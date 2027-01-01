# VIP join link

Boardwalk Basket sends customers who are not VIP here with "Join with ACCOOP". They land straight in the VIP form.

## Rule

`?join=vip` on any page of the site opens the registration form at once:

| In the form | Value |
| --- | --- |
| Heading | Apply for VIP Membership |
| Type of Membership | VIP Member |
| Do you receive any public assistant? | **Yes**, the applicant can change it |

- Any other value of `join`, or none: nothing opens by itself.
- The page's own buttons work as before and leave the public assistance question empty.
- The checks do not change: "No" is refused, and so is anyone under 18 or outside Atlantic City.
- `return_url` also comes with the link. It is not used yet.

## Code

- `app/components/FormModal.tsx`: reads the link and opens the form through the same `openFormModal` event as the buttons.
- `app/components/JoinCoopForm.tsx`: `initialPublicAssistance`.
- Boardwalk Basket adds `join=vip` to the joining page saved in its admin (Settings > VIP).

## Tests

`e2e/locked-location.spec.mjs`, "VIP join link" (it shares the API mocks of that file). See
[atlantic-city-locked-location.md](atlantic-city-locked-location.md) for how to run it.
