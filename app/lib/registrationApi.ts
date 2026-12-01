/**
 * Registration API layer for the native "Join the Co-Op" form.
 *
 * Talks to the OneConnect360 backend. All network access is isolated here so the form
 * component never calls fetch directly.
 *
 * Base URL: configured via NEXT_PUBLIC_ONECONNECT_API_BASE in .env.local or .env
 * See .env.example for configuration details.
 *
 * Verified endpoints (GET, JSON `{ "data": [...] }`):
 *   /api/location/countries
 *   /api/location/states?country_id=<id>
 *   /api/location/counties?state_id=<id>
 *   /api/location/cities?county_id=<id>
 *   /api/location/zip-codes?city_id=<id>          (items use `zip_code`, not `name`)
 *   POST /api/customers/register                   (422 returns { message, errors })
 */

export interface Option {
  /** Value submitted to the API (location IDs are numeric strings; zip is the code). */
  value: string;
  /** Human-readable label shown in the dropdown. */
  label: string;
}

/** Form-shaped payload. Mapped to the API's snake_case fields inside submitRegistration. */
export interface RegistrationPayload {
  email: string;
  firstName: string;
  middleInitial: string;
  lastName: string;
  otherName: string;
  address: string;
  phone: string;
  alternatePhone: string;
  /** Location IDs (as strings) from the cascading dropdowns. */
  country: string;
  state: string;
  county: string;
  city: string;
  /** Zip code string, e.g. "08401". */
  zip: string;
  dateOfBirth: string;
  gender: string;
  preferredLanguage: string;
  veteranStatus: string;
  isPublicAssessment: string;
  /** Omitted for Community Owners: they get no login account. */
  password?: string;
  /** Human-readable membership pathway label, e.g. "Patron Member". */
  membershipType: string;
  /** Google reCAPTCHA v3 token; the backend must verify it via siteverify. */
  recaptchaToken: string;
}

export interface SubmitResult {
  ok: boolean;
  /** Human-readable summary message (success or error). */
  message?: string;
  /** Per-field errors keyed by the FORM field name, ready to merge into form state. */
  fieldErrors?: Record<string, string>;
}

const API_BASE = (process.env.NEXT_PUBLIC_ONECONNECT_API_BASE || '').replace(/\/$/, '');

/* ------------------------------------------------------------------ *
 * Location lookups
 * ------------------------------------------------------------------ */

interface RawLocation {
  id?: number | string;
  name?: string;
  zip_code?: string;
}

async function fetchData(path: string): Promise<RawLocation[]> {
  try {
    const res = await fetch(`${API_BASE}${path}`, { headers: { Accept: 'application/json' } });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? (json.data as RawLocation[]) : [];
  } catch {
    return [];
  }
}

/** Map {id,name} rows to options, de-duplicated by value. */
function toIdOptions(rows: RawLocation[]): Option[] {
  const seen = new Set<string>();
  const out: Option[] = [];
  for (const r of rows) {
    const value = String(r.id ?? '');
    if (!value || seen.has(value)) continue;
    seen.add(value);
    out.push({ value, label: r.name ?? value });
  }
  return out;
}

export async function getCountries(): Promise<Option[]> {
  return toIdOptions(await fetchData('/api/location/countries'));
}

export async function getStates(countryId: string): Promise<Option[]> {
  if (!countryId) return [];
  return toIdOptions(await fetchData(`/api/location/states?country_id=${encodeURIComponent(countryId)}`));
}

export async function getCounties(stateId: string): Promise<Option[]> {
  if (!stateId) return [];
  return toIdOptions(await fetchData(`/api/location/counties?state_id=${encodeURIComponent(stateId)}`));
}

export async function getCities(countyId: string): Promise<Option[]> {
  if (!countyId) return [];
  return toIdOptions(await fetchData(`/api/location/cities?county_id=${encodeURIComponent(countyId)}`));
}

/** Cities for a state. This backend keys cities by state (not county). */
export async function getCitiesByState(stateId: string): Promise<Option[]> {
  if (!stateId) return [];
  return toIdOptions(await fetchData(`/api/location/cities?state_id=${encodeURIComponent(stateId)}`));
}

/** Zip codes use the `zip_code` field; the option value IS the code (what register expects). */
export async function getZips(cityId: string): Promise<Option[]> {
  if (!cityId) return [];
  const rows = await fetchData(`/api/location/zip-codes?city_id=${encodeURIComponent(cityId)}`);
  const seen = new Set<string>();
  const out: Option[] = [];
  for (const r of rows) {
    const code = r.zip_code ?? '';
    if (!code || seen.has(code)) continue;
    seen.add(code);
    out.push({ value: code, label: code });
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Locked location (Atlantic City only)
 * ------------------------------------------------------------------ */

/** The co-op serves Atlantic City, NJ only — the forms pin city / zip / county to these. */
export const LOCKED_CITY_NAME = 'Atlantic City';
export const LOCKED_ZIP_CODE = '08401';
/** The API names the county "Atlantic County"; plain "Atlantic" is accepted too. */
const LOCKED_COUNTY_RE = /^atlantic(\s+county)?$/i;

export interface LockedLocation {
  /** One-item lists, so the pinned values still render with their labels. Empty if the API had no match. */
  cities: Option[];
  counties: Option[];
  zips: Option[];
  /** Selected values ('' when the API had no match). IDs differ per environment, so they are looked up by name. */
  city: string;
  county: string;
  zip: string;
}

/** Resolves Atlantic City / Atlantic County / 08401 within a state (New Jersey). */
export async function getLockedLocation(stateId: string): Promise<LockedLocation> {
  const [cities, counties] = await Promise.all([getCitiesByState(stateId), getCounties(stateId)]);
  const city = cities.find((o) => o.label.trim().toLowerCase() === LOCKED_CITY_NAME.toLowerCase());
  const county = counties.find((o) => LOCKED_COUNTY_RE.test(o.label.trim()));
  const zips = city ? (await getZips(city.value)).filter((o) => o.value === LOCKED_ZIP_CODE) : [];
  return {
    cities: city ? [city] : [],
    counties: county ? [county] : [],
    zips,
    city: city?.value ?? '',
    county: county?.value ?? '',
    zip: zips[0]?.value ?? '',
  };
}

/* ------------------------------------------------------------------ *
 * Submit
 * ------------------------------------------------------------------ */

/** Maps API (snake_case) error keys back to FORM field names for inline highlighting. */
const API_TO_FORM_FIELD: Record<string, string> = {
  first_name: 'firstName',
  middle_name: 'middleInitial',
  last_name: 'lastName',
  other_name: 'otherName',
  email: 'email',
  address: 'address',
  phone: 'phone',
  alternate_phone: 'alternatePhone',
  country_id: 'country',
  state_id: 'state',
  county_id: 'county',
  city_id: 'city',
  zip_code: 'zip',
  dob: 'dateOfBirth',
  gender: 'gender',
  language_code: 'preferredLanguage',
  veteran_status: 'veteranStatus',
  public_assistance: 'isPublicAssessment',
  password: 'password',
  membership_type: 'membershipType',
};

export async function submitRegistration(payload: RegistrationPayload): Promise<SubmitResult> {
  const body = {
    first_name: payload.firstName,
    middle_name: payload.middleInitial,
    last_name: payload.lastName,
    other_name: payload.otherName,
    email: payload.email,
    address: payload.address,
    phone: payload.phone,
    alternate_phone: payload.alternatePhone,
    country_id: payload.country,
    state_id: payload.state,
    county_id: payload.county,
    city_id: payload.city,
    zip_code: payload.zip,
    dob: payload.dateOfBirth,
    gender: payload.gender,
    language_code: payload.preferredLanguage,
    veteran_status: payload.veteranStatus,
    public_assistance: payload.isPublicAssessment,
    ...(payload.password ? { password: payload.password, password_confirmation: payload.password } : {}),
    source: 'acoop',
    membership_type: payload.membershipType,
    'g-recaptcha-response': payload.recaptchaToken,
  };

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/customers/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, message: 'Network error — please check your connection and try again.' };
  }

  if (res.ok) {
    return { ok: true, message: 'Your registration was submitted successfully.' };
  }

  // Parse Laravel-style validation / error responses.
  let message = `Submission failed (${res.status}). Please review your details and try again.`;
  const fieldErrors: Record<string, string> = {};
  try {
    const data = await res.json();
    if (data?.message) message = String(data.message);
    if (data?.errors && typeof data.errors === 'object') {
      for (const [apiKey, msgs] of Object.entries(data.errors as Record<string, string[]>)) {
        const formKey = API_TO_FORM_FIELD[apiKey];
        const text = Array.isArray(msgs) ? msgs[0] : String(msgs);
        if (formKey) fieldErrors[formKey] = text;
      }
    }
  } catch {
    /* keep default message */
  }

  return { ok: false, message, fieldErrors: Object.keys(fieldErrors).length ? fieldErrors : undefined };
}

/* ------------------------------------------------------------------ *
 * Static option lists (not location-dependent)
 * ------------------------------------------------------------------ */

export const GENDER_OPTIONS: Option[] = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'non-binary', label: 'Non-binary' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

/** Values are ISO 639-1 language codes (sent as language_code). */
export const LANGUAGE_OPTIONS: Option[] = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
  { value: 'zh', label: 'Mandarin' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'ar', label: 'Arabic' },
];

export const VETERAN_OPTIONS: Option[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

/** The 4 membership pathways shown on /membership — shared by every native intake form. */
export type MembershipType = 'patron' | 'premium' | 'owner' | 'sponsor';

/** Labels shown to applicants in the "Type of Membership" dropdown. */
export const MEMBERSHIP_TYPE_OPTIONS: { value: MembershipType; label: string }[] = [
  { value: 'patron', label: 'Patron Member' },
  { value: 'premium', label: 'VIP Member' },
  { value: 'owner', label: 'Community Owner Member / Class A Community Stock' },
  { value: 'sponsor', label: 'Corporate / Sponsor Member' },
];

/**
 * Labels submitted to the registration API. Kept separate from the display labels so
 * renaming a pathway on the site (e.g. "Premium Access" → "VIP") never changes the
 * value the backend/CRM receives.
 */
const MEMBERSHIP_TYPE_API_LABELS: Record<MembershipType, string> = {
  patron: 'Patron Member',
  premium: 'Premium Access Member',
  owner: 'Community Owner Member / Class A Community Stock',
  sponsor: 'Corporate / Sponsor Member',
};

export function membershipTypeLabel(type: MembershipType): string {
  return MEMBERSHIP_TYPE_API_LABELS[type] ?? type;
}
