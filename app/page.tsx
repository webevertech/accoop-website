import Link from 'next/link';
import Image from 'next/image';
import { Users, ShoppingCart, Heart, DollarSign, Pill, Store, ShoppingBag, Briefcase, Building2, Handshake, ArrowRight, Smartphone, GraduationCap, Hotel, Home as HomeIcon, Sparkles, Car, ClipboardList, UtensilsCrossed, Stethoscope } from 'lucide-react';
import CTAButton from './components/CTAButton';
import LearnMoreDownloads from './components/LearnMoreDownloads';

export const metadata = {
  title: 'Atlantic City Community Cooperative | Community-Owned Supermarket & Social Impact Hub',
  description: 'AC COOP is building a community-owned supermarket, Boardwalk Basket digital marketplace, and social impact center in Atlantic City, NJ. Join as a member, vendor, or sponsor today.',
  alternates: { canonical: 'https://accoop.com' },
};

export default function Home() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-primary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center min-h-[85vh] py-16 md:py-20">
            {/* Left: Text Content */}
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-full text-sm font-semibold">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                Community-Owned Cooperative
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] text-white">
                Atlantic City Owned.
                <br />
                Atlantic City Built.
                <br />
                <span className="text-[#f8cfa0]">Atlantic City Powered.</span>
              </h1>

              <p className="text-lg text-white/85 max-w-lg leading-relaxed">
                <span className="font-semibold text-white">Community wealth requires community ownership.</span>
                {' '}We&apos;re building a community-owned supermarket, delivery network, and social impact center that:
              </p>

              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-white/90 text-sm max-w-lg">
                {[
                  'Addresses food insecurity',
                  'Creates local jobs',
                  'Supports small businesses',
                  'Revitalizes vacant property',
                  'Keeps wealth in AC',
                ].map((item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-accent rounded-full shrink-0" />
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <CTAButton className="bg-white text-primary hover:bg-cream px-7 py-3.5 rounded-full font-heading font-semibold transition-all duration-300 hover:shadow-lg w-full sm:w-auto inline-flex items-center justify-center">
                  Become a Member
                </CTAButton>
                <CTAButton formType="vendor" className="bg-transparent hover:bg-white/15 text-white px-7 py-3.5 rounded-full font-heading font-semibold transition-all duration-300 border-2 border-white/70 w-full sm:w-auto inline-flex items-center justify-center">
                  Become a Vendor
                </CTAButton>
                <CTAButton formType="sponsor" className="bg-accent hover:bg-accent/90 text-foreground px-7 py-3.5 rounded-full font-heading font-semibold transition-all duration-300 hover:shadow-lg w-full sm:w-auto inline-flex items-center justify-center">
                  Become A Sponsor
                </CTAButton>
              </div>

              {/* Membership Goals */}
              <div className="flex gap-8 pt-4 border-t border-white/20">
                <div>
                  <p className="text-2xl font-heading font-bold text-white">1,000</p>
                  <p className="text-sm text-white/90">member-owners in 2026</p>
                </div>
                <div>
                  <p className="text-2xl font-heading font-bold text-white">2,500</p>
                  <p className="text-sm text-white/90">member-owners by 2027</p>
                </div>
              </div>
            </div>

            {/* Right: Boardwalk Basket App Image */}
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-lg">
                <Image
                  src="/boardwalk-basket.jpg"
                  alt="Boardwalk Basket - Atlantic City's Own Digital Marketplace app"
                  width={800}
                  height={1000}
                  quality={90}
                  priority
                  className="object-contain w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="relative -mt-10 z-10 pb-8" aria-label="Quick links">
        <h2 className="sr-only">Explore the Co-Op</h2>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { title: 'Membership', icon: Users, href: '/membership', desc: 'Join our community' },
              { title: 'Shop', icon: ShoppingCart, href: '/boardwalk-basket', desc: 'Fresh local products' },
              { title: 'Become a Vendor', icon: Store, href: '/vendors', desc: 'Sell with us' },
              { title: 'Become A Sponsor', icon: DollarSign, href: '/sponsorship', desc: 'Support the co-op' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="bg-white p-5 sm:p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group border border-gray-100"
                >
                  <div className="w-12 h-12 sm:w-14 sm:h-14 mb-3 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg sm:text-xl text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/80 hidden sm:block">{item.desc}</p>
                  <div className="flex items-center gap-1 text-primary text-sm font-medium mt-2 group-hover:gap-2 transition-all duration-300">
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
                What Is Atlantic City<br />
                <span className="text-primary">Community Co-op?</span>
              </h2>
              <p className="text-lg text-foreground/80 leading-relaxed">
                Atlantic City Community Cooperative is more than a grocery store. It is a people-powered movement where Atlantic City residents are coming together to own the problem, build the solution, and change the narrative about their city.
              </p>
              <ul className="space-y-3">
                {[
                  'A full-service digital supermarket',
                  'A digital marketplace, "Boardwalk Basket" — a delivery platform built just for Atlantic City',
                  'A Social Impact & Resource Center connecting services to community',
                  'Workforce and entrepreneurship pathways',
                ].map((feature) => (
                  <li key={feature} className="flex items-start">
                    <svg className="w-6 h-6 text-primary mr-3 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <p className="text-lg font-heading font-semibold text-foreground">
                We are not just a supermarket — we are building community wealth infrastructure.
              </p>
              <Link
                href="/about"
                className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-heading font-semibold transition-all duration-300 hover:shadow-lg"
              >
                Learn More About Us
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-4/3 rounded-3xl shadow-2xl overflow-hidden">
                <Image
                  src="/04.webp"
                  alt="7 South Carolina Ave building - future home of ACCOOP"
                  width={800}
                  height={600}
                  quality={85}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-foreground p-6 rounded-2xl shadow-xl">
                <div className="text-2xl font-heading font-bold">Opening</div>
                <div className="text-sm font-medium">Spring 2027</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marketplace Preview - Boardwalk Basket */}
      <section className="py-20 bg-cream relative overflow-hidden">
        {/* Boardwalk Basket logo watermark - bottom right on desktop */}
        <div className="absolute bottom-8 right-8 pointer-events-none hidden lg:block">
          <Image
            src="/boardwalk-basket-logo.png"
            alt=""
            width={300}
            height={300}
            className="opacity-[0.08] object-contain w-56 h-auto"
            aria-hidden="true"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-4">
            <p className="text-sm font-heading font-semibold text-primary uppercase tracking-wider mb-2">Boardwalk Basket</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Atlantic City&apos;s Digital Marketplace
            </h2>
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
              Atlantic City&apos;s own digital supermarket &amp; social impact hub
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {[
              { title: 'Groceries Delivery', icon: ShoppingBag, desc: 'Fresh groceries delivered to your door' },
              { title: 'Education & Training', icon: GraduationCap, desc: 'Workforce development and skills training' },
              { title: 'Hotel Booking', icon: Hotel, desc: 'Local hotel reservations and travel' },
              { title: 'Retail', icon: Store, desc: 'Shop local retail and everyday essentials' },
              { title: 'Home Services', icon: HomeIcon, desc: 'Repairs, cleaning, and maintenance' },
              { title: 'Local Vendors', icon: ShoppingCart, desc: 'Supporting Atlantic City small businesses' },
              { title: 'Pharmacy on Demand', icon: Pill, desc: 'Medications and health essentials delivered' },
              { title: 'Beauty & Wellness', icon: Sparkles, desc: 'Salons, spas, and self-care services' },
              { title: 'Social Services', icon: Heart, desc: 'Community support and resources' },
              { title: 'Automotive Services', icon: Car, desc: 'Car repair, detailing, and maintenance' },
              { title: 'Professional Services', icon: ClipboardList, desc: 'Legal, financial, and business services' },
              { title: 'Food Delivery', icon: UtensilsCrossed, desc: 'Local restaurant meals delivered' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 group">
                  <div className="w-12 h-12 mb-3 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-foreground/70">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
            <div className="flex items-center gap-4">
              <Image
                src="/boardwalk-basket-logo.png"
                alt="Boardwalk Basket"
                width={80}
                height={80}
                className="w-16 h-16 object-contain"
              />
              <div>
                <p className="font-heading font-bold text-foreground text-lg">Boardwalk Basket</p>
                <p className="text-sm text-foreground/80">Atlantic City&apos;s Own Delivery Network</p>
              </div>
            </div>
          </div>

          <div className="text-center space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://www.boardwalkbasket.com/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-heading font-semibold transition-all duration-300 hover:shadow-lg"
              >
                Explore the Market
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
              <div className="flex items-center gap-2 text-foreground/80">
                <Smartphone className="w-5 h-5" />
                <span className="text-sm font-medium">Download the App — Coming Spring 2027</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Impact Model */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Our Impact Model
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              More than a supermarket — we are building a comprehensive model for community transformation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {[
              { title: 'Food Access', icon: ShoppingCart, desc: 'Affordable fresh food in a full-service supermarket' },
              { title: 'Job Creation', icon: Briefcase, desc: 'Local hiring with workforce pathways' },
              { title: 'Small Business Support', icon: Store, desc: 'Vendor incubation and digital marketplace access' },
              { title: 'Center for Social Impact', icon: Building2, desc: 'Comprehensive services to empower our community members and create lasting positive change' },
              { title: 'Health Concierge Network', icon: Stethoscope, desc: 'Connecting members to healthcare providers, wellness resources, and preventive care' },
              { title: 'Community Ownership', icon: Handshake, desc: 'Residents become owners — not just customers' },
            ].map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.title} className="flex items-start space-x-4 bg-cream p-6 rounded-2xl hover:bg-primary/10 transition-colors duration-300 group">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300 shrink-0">
                    <Icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-lg text-foreground mb-1">{service.title}</h3>
                    <p className="text-sm text-foreground/70">{service.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/social-impact"
              className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-full font-heading font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Partners & Supporters */}
      <section className="py-12 bg-cream border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-heading font-semibold text-foreground/70 uppercase tracking-wider mb-8">
            Our Partners & Supporters
          </p>
          <div className="grid grid-cols-5 gap-2 sm:gap-4 lg:gap-6 max-w-5xl mx-auto items-stretch">
            {[
              { src: '/logo-300x114-1 (2).png', alt: 'NJEDA' },
              { src: '/iitnj logo.png', alt: 'Ideal Institute' },
              { src: '/CG-Transparent.png', alt: 'Common Ground' },
              { src: '/Seal_of_Atlantic_City,_New_Jersey.jpg', alt: 'City of Atlantic City' },
              { src: '/CRDA_State_logo.png', alt: 'Casino Reinvestment Development Authority (CRDA)' },
            ].map((partner) => (
              <div key={partner.alt} className="h-20 sm:h-28 lg:h-32 bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-2 sm:p-4">
                <Image src={partner.src} alt={partner.alt} width={220} height={100} className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learn More — downloadable project brief + the two state reports */}
      <LearnMoreDownloads />

      {/* Investment CTA */}
      <section className="py-20 bg-linear-to-r from-primary to-primary-dark text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold">
            Invest in Atlantic City&apos;s Future
          </h2>
          <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Join us as a vendor, sponsor, or investor. Help build a sustainable, community-owned economy that creates jobs, provides essential services, and transforms lives.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <CTAButton formType="vendor" className="bg-white text-primary hover:bg-cream px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 hover:shadow-2xl w-full sm:w-auto inline-flex items-center justify-center">
              Become a Vendor
            </CTAButton>
            <CTAButton formType="sponsor" membershipType="sponsor" className="bg-accent hover:bg-accent/90 text-foreground px-8 py-4 rounded-full font-heading font-semibold text-lg transition-all duration-300 hover:shadow-2xl w-full sm:w-auto inline-flex items-center justify-center">
              Become A Sponsor
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
