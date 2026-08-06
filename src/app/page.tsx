import { LeadForm } from '@/components/LeadForm';
import { en } from '@/locales/en';
import { fr } from '@/locales/fr';
import { formOptions } from '@/lib/schemas';
import Image from 'next/image';
import { PricingSection } from '@/components/PricingSection';

const asOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }));

const bookingFields = [
  { name: 'fullName', label: 'Full name / Nom complet', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email / Courriel', type: 'email' as const, required: true, autocomplete: 'email' },
  { name: 'phone', label: 'Phone / Téléphone', type: 'tel' as const, required: true, autocomplete: 'tel' },
  { name: 'address', label: 'Address / Adresse', required: true, autocomplete: 'street-address' },
  { name: 'city', label: 'City / Ville', required: true, autocomplete: 'address-level2' },
  { name: 'province', label: 'Province / Province', type: 'select' as const, required: true, autocomplete: 'address-level1', options: asOptions(formOptions.provinces) },
  { name: 'serviceNeeded', label: 'Service needed / Service demandé', type: 'select' as const, required: true, options: asOptions(formOptions.bookingServices) },
  { name: 'servicePlan', label: 'Service plan / Type de forfait', type: 'radioCards' as const, required: true, options: [
    { value: 'per_bin', label: 'Pay per bin — CAD $4.99 per bin' },
    { value: 'monthly', label: 'Monthly plan — CAD $45 per month' },
  ] },
  { name: 'preferredDate', label: 'Preferred date / Date souhaitée', type: 'date' as const, required: true },
  { name: 'preferredTime', label: 'Preferred time / Heure souhaitée', type: 'select' as const, required: true, options: asOptions(formOptions.preferredTimes) },
  { name: 'numberOfBins', label: 'Number of bins / Nombre de bacs', type: 'number' as const, min: 1, max: 10, required: true },
  { name: 'binTypes', label: 'Bin types / Types de bacs', type: 'checkboxes' as const, required: true, options: asOptions(formOptions.binTypes) },
  { name: 'notes', label: 'Details / Détails', type: 'textarea' as const, placeholder: 'Access instructions, pets, mobility needs or additional details' },
  {
    name: 'termsAccepted',
    label: 'Terms accepted / Conditions acceptées',
    type: 'checkbox' as const,
    required: true,
    text: 'I confirm that the information provided is correct and I agree to be contacted by CurbMate Canada.',
  },
];

const helperFields = [
  { name: 'fullName', label: 'Full name / Nom complet', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email / Courriel', type: 'email' as const, required: true, autocomplete: 'email' },
  { name: 'phone', label: 'Phone / Téléphone', type: 'tel' as const, required: true, autocomplete: 'tel' },
  { name: 'city', label: 'City / Ville', required: true, autocomplete: 'address-level2' },
  { name: 'province', label: 'Province / Province', type: 'select' as const, required: true, autocomplete: 'address-level1', options: asOptions(formOptions.provinces) },
  { name: 'availability', label: 'Availability / Disponibilités', type: 'checkboxes' as const, required: true, options: asOptions(formOptions.availabilityOptions) },
  { name: 'transportationMethod', label: 'Transportation method / Moyen de transport', type: 'select' as const, required: true, options: asOptions(formOptions.transportationMethods) },
  {
    name: 'experience',
    label: 'Experience / Expérience',
    type: 'textarea' as const,
    placeholder: 'Tell us about customer service, delivery, cleaning, landscaping, caregiving or other relevant experience.',
  },
  {
    name: 'backgroundCheckAccepted',
    label: 'Background check accepted / Vérification des antécédents acceptée',
    type: 'checkbox' as const,
    required: true,
    text: 'I understand that CurbMate Canada may request a background check before assigning services.',
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" aria-label="CurbMate Canada home"><Image className="header-logo" src="/images/curbmate-canada-logo.png" alt="CurbMate Canada logo" width={300} height={100} priority /></a>
        <a className="button-link compact" href="#booking-form">Book a service / Réserver un service</a>
      </header>
      <section className="hero">
        <Image className="hero-logo" src="/images/curbmate-canada-logo.png" alt="CurbMate Canada logo" width={300} height={100} priority />
        <p className="eyebrow">{en.brand}</p>
        <h1>{en.heroTitle}</h1>
        <p>{en.heroSubtitle}</p>
        <p lang="fr">{fr.heroSubtitle}</p>
      </section>

      <PricingSection />

      <section className="info-grid" aria-labelledby="how-it-works">
        <article className="card">
          <h2 id="how-it-works">How it works / Comment ça marche</h2>
          <ol className="steps">
            <li>Book your service</li>
            <li>A local helper is assigned</li>
            <li>Your bins are moved safely and on time</li>
          </ol>
        </article>
        <article className="card trust-card">
          <h2>Why choose CurbMate Canada</h2>
          <ul>
            <li>Local and reliable helpers</li>
            <li>Simple online booking</li>
            <li>Flexible scheduling</li>
            <li>Service across participating Canadian communities</li>
          </ul>
          <p className="notice">CurbMate Canada is currently launching in selected communities in the Greater Toronto Area. Availability may vary by location.</p>
        </article>
      </section>

      <section className="grid" aria-label="CurbMate Canada forms">
        <LeadForm title={en.bookingTitle} endpoint="/api/bookings" fields={bookingFields} submitLabel="Book service / Réserver" />
        <LeadForm title={en.helperTitle} endpoint="/api/helpers" fields={helperFields} submitLabel="Apply / Postuler" />
      </section>

      <footer className="footer">
        <Image className="footer-logo" src="/images/curbmate-canada-logo.png" alt="CurbMate Canada logo" width={180} height={60} />
        <div className="footer-details"><strong>CurbMate Canada</strong>
        <a href="mailto:curbmatecanada@gmail.com">curbmatecanada@gmail.com</a></div>
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
        <span>© 2026 CurbMate Canada</span>
      </footer>
    </main>
  );
}
