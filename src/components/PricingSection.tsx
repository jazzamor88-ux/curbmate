'use client';

function choosePlan(plan: 'per_bin' | 'monthly') {
  document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.dispatchEvent(new CustomEvent('curbmate:choose-plan', { detail: plan }));
}

export function PricingSection() {
  return (
    <section className="pricing-section" aria-labelledby="pricing-title">
      <div className="section-heading"><p className="eyebrow">Simple, transparent pricing</p><h2 id="pricing-title">Pricing / Tarifs</h2></div>
      <div className="pricing-grid">
        <article className="pricing-card">
          <p className="plan-label">Pay as you need it</p><h3>Pay per bin / Paiement par bac</h3><p className="price">CAD $4.99 <small>per bin</small></p>
          <p>Ideal for occasional curbside service. You only pay for the number of bins selected.</p>
          <p lang="fr">Idéal pour un service occasionnel. Vous payez seulement pour le nombre de bacs sélectionnés.</p>
          <ul className="price-examples"><li>1 bin: CAD $4.99</li><li>2 bins: CAD $9.98</li><li>3 bins: CAD $14.97</li><li>4 bins: CAD $19.96</li></ul>
          <button type="button" onClick={() => choosePlan('per_bin')}>Choose pay-per-bin / Choisir par bac</button>
        </article>
        <article className="pricing-card featured">
          <p className="plan-label">Predictable monthly service</p><h3>Monthly curbside plan / Forfait mensuel</h3><p className="price">CAD $45 <small>per month</small></p>
          <p>We move your bins to the curb once per week, regardless of the number of bins.</p>
          <p lang="fr">Nous sortons vos bacs une fois par semaine, peu importe le nombre de bacs.</p>
          <ul><li>One scheduled service per week.</li><li>Includes any number of household garbage, recycling and organic bins.</li><li>Monthly plan renews every month until cancelled.</li><li>Additional unscheduled visits are not included.</li></ul>
          <button type="button" onClick={() => choosePlan('monthly')}>Choose monthly plan / Choisir le forfait mensuel</button>
        </article>
      </div>
    </section>
  );
}
