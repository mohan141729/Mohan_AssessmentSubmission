import './ServiceSummary.css'

function ServiceSummary({ summary }) {
  if (!summary) {
    return null
  }

  const fields = [
    { label: 'Service', value: summary.service },
    { label: 'Your Referrals', value: summary.yourReferrals },
    { label: 'Active Referrals', value: summary.activeReferrals },
    { label: 'Total Ref. Earnings', value: summary.totalRefEarnings },
  ]

  return (
    <section className="service-summary" aria-label="Service summary">
      <h2 className="section-title">Service summary</h2>
      <div className="service-summary__grid">
        {fields.map((field) => (
          <div key={field.label} className="service-summary__item">
            <span>{field.label}</span>
            <strong>{field.value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ServiceSummary
