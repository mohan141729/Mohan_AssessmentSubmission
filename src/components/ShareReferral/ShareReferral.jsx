import './ShareReferral.css'

function ShareReferral({ referral }) {
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <section className="share-referral" aria-label="Share referral">
      <h2 className="section-title">Refer friends and earn more</h2>
      <div className="share-referral__grid">
        <div className="share-referral__field">
          <label htmlFor="referral-link">Your Referral Link</label>
          <div className="share-referral__row">
            <input id="referral-link" value={referral?.link || ''} readOnly />
            <button type="button" onClick={() => copyToClipboard(referral?.link)}>
              Copy
            </button>
          </div>
        </div>
        <div className="share-referral__field">
          <label htmlFor="referral-code">Your Referral Code</label>
          <div className="share-referral__row">
            <input id="referral-code" value={referral?.code || ''} readOnly />
            <button type="button" onClick={() => copyToClipboard(referral?.code)}>
              Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShareReferral
