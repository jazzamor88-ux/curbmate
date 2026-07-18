import { LeadForm } from '@/components/LeadForm';
import { en } from '@/locales/en';
import { fr } from '@/locales/fr';

const bookingFields = [
  { name: 'name', label: 'Name / Nom' },
  { name: 'email', label: 'Email / Courriel', type: 'email' },
  { name: 'phone', label: 'Phone / Téléphone' },
  { name: 'city', label: 'City / Ville' },
  { name: 'service', label: 'Service needed / Service demandé' },
  { name: 'preferredDate', label: 'Preferred date / Date souhaitée', type: 'date' },
  { name: 'details', label: 'Details / Détails', textarea: true },
];

const helperFields = [
  { name: 'name', label: 'Name / Nom' },
  { name: 'email', label: 'Email / Courriel', type: 'email' },
  { name: 'phone', label: 'Phone / Téléphone' },
  { name: 'city', label: 'City / Ville' },
  { name: 'availability', label: 'Availability / Disponibilités' },
  { name: 'experience', label: 'Experience / Expérience', textarea: true },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">{en.brand}</p>
        <h1>{en.heroTitle}</h1>
        <p>{en.heroSubtitle}</p>
        <p lang="fr">{fr.heroSubtitle}</p>
      </section>
      <section className="grid">
        <LeadForm title={en.bookingTitle} endpoint="/api/bookings" fields={bookingFields} />
        <LeadForm title={en.helperTitle} endpoint="/api/helpers" fields={helperFields} />
      </section>
    </main>
  );
}
