import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fetchReferralsData } from '../../services/referralApi'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'
import Navbar from '../../components/Navbar/Navbar'
import './ReferralDetails.css'

function ReferralDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [referral, setReferral] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isActive = true

    const loadReferral = async () => {
      try {
        setLoading(true)
        setError('')
        const payload = await fetchReferralsData({ id })
        const responseData = payload?.data || payload

        let nextReferral = null

        if (Array.isArray(responseData)) {
          nextReferral = responseData.find((item) => String(item.id) === String(id))
        } else if (responseData?.referrals && Array.isArray(responseData.referrals)) {
          nextReferral = responseData.referrals.find((item) => String(item.id) === String(id))
        } else if (responseData && typeof responseData === 'object') {
          if (String(responseData.id) === String(id)) {
            nextReferral = responseData
          }
        }

        if (!isActive) {
          return
        }

        setReferral(nextReferral)
      } catch (err) {
        if (!isActive) {
          return
        }
        setError(err.message || 'Unable to load referral')
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    loadReferral()

    return () => {
      isActive = false
    }
  }, [id])

  if (loading) {
    return <div className="loading-state">Loading referral details...</div>
  }

  if (error || !referral) {
    return (
      <main className="not-found-page">
        <h1>Referral not found</h1>
      </main>
    )
  }

  return (
    <>
      <Navbar />
      <main className="dashboard-layout">
        <Link to="/" className="back-link">← Back to dashboard</Link>
        <header className="dashboard-header" style={{ marginBottom: '1.5rem' }}>
          <h1>Referral Details</h1>
          <p>Full information for this referral partner.</p>
        </header>
        
        <section className="detail-card">
          <div className="detail-card__header">
            <h2>{referral.name}</h2>
            <span className="service-pill">{referral.serviceName}</span>
          </div>
          <hr className="detail-card__divider" />
          <dl className="detail-list">
            <div className="detail-list__row">
              <dt>Referral ID</dt>
              <dd>{referral.id}</dd>
            </div>
            <div className="detail-list__row">
              <dt>Name</dt>
              <dd>{referral.name}</dd>
            </div>
            <div className="detail-list__row">
              <dt>Service Name</dt>
              <dd>{referral.serviceName}</dd>
            </div>
            <div className="detail-list__row">
              <dt>Date</dt>
              <dd>{formatDate(referral.date)}</dd>
            </div>
            <div className="detail-list__row">
              <dt>Profit</dt>
              <dd>{formatCurrency(referral.profit)}</dd>
            </div>
          </dl>
        </section>
      </main>
    </>
  )
}

export default ReferralDetails
