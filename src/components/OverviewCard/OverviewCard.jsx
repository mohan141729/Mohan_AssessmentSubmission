import './OverviewCard.css'

function OverviewCard({ label, value }) {
  const getSymbol = (lbl) => {
    switch (lbl) {
      case 'Total Balance': return '$'
      case 'Discount Percentage': return '💳'
      case 'Total Referral': return '🔗'
      case 'Discount Amount': return '⏳'
      case 'Commission Amount': return '%'
      case 'Total Earning': return '💰'
      case 'Commission Discount': return '👥'
      case 'Total Bank Transfer': return '⇄'
      default: return '$'
    }
  }

  return (
    <article className="overview-card">
      <div className="overview-card__icon" aria-hidden="true">
        <span>{getSymbol(label)}</span>
      </div>
      <h3 className="overview-card__value">{value}</h3>
      <p className="overview-card__label">{label}</p>
    </article>
  )
}

export default OverviewCard
