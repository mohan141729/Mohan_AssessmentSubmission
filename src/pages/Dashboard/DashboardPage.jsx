import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import OverviewCard from '../../components/OverviewCard/OverviewCard'
import Pagination from '../../components/Pagination/Pagination'
import ReferralTable from '../../components/ReferralTable/ReferralTable'
import ServiceSummary from '../../components/ServiceSummary/ServiceSummary'
import ShareReferral from '../../components/ShareReferral/ShareReferral'
import { fetchReferralsData } from '../../services/referralApi'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'
import './DashboardPage.css'

function DashboardPage() {
  const navigate = useNavigate()
  const [metrics, setMetrics] = useState([])
  const [serviceSummary, setServiceSummary] = useState(null)
  const [referral, setReferral] = useState(null)
  const [referrals, setReferrals] = useState([])
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('desc')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let isActive = true
    const timeoutId = setTimeout(async () => {
      try {
        setLoading(true)
        setError('')
        const payload = await fetchReferralsData({ search, sort })
        if (!isActive) {
          return
        }

        const responseData = payload?.data || payload
        const nextMetrics = responseData?.metrics || []
        const nextSummary = responseData?.serviceSummary || {}
        const nextReferral = responseData?.referral || {}
        const nextReferrals = responseData?.referrals || []

        setMetrics(nextMetrics)
        setServiceSummary(nextSummary)
        setReferral(nextReferral)
        setReferrals(nextReferrals)
        setPage(1)
      } catch (err) {
        if (!isActive) {
          return
        }
        setError(err.message || 'Something went wrong')
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }, 300)

    return () => {
      isActive = false
      clearTimeout(timeoutId)
    }
  }, [search, sort])

  const totalPages = Math.max(1, Math.ceil(referrals.length / 10))
  const startIndex = (page - 1) * 10
  const paginatedReferrals = referrals.slice(startIndex, startIndex + 10)

  const rows = useMemo(
    () =>
      paginatedReferrals.map((item) => ({
        ...item,
        date: formatDate(item.date),
        profit: formatCurrency(item.profit),
      })),
    [paginatedReferrals],
  )

  return (
    <>
      <Navbar />
      <main className="dashboard-layout">
        <section className="dashboard-content">
          <header className="dashboard-header">
            <h1>Referral Dashboard</h1>
            <p>Track your referrals, earnings, and partner activity in one place.</p>
          </header>

          {error && (
            <div className="error-banner" role="alert">
              {error}
            </div>
          )}

          <section className="overview-section" role="region" aria-label="Overview metrics">
            <h2 className="section-title">Overview</h2>
            <div className="overview-grid">
              {metrics.map((metric) => (
                <OverviewCard key={metric.id || metric.label} label={metric.label} value={metric.value} />
              ))}
            </div>
          </section>

          <ServiceSummary summary={serviceSummary} />
          <ShareReferral referral={referral} />

          <section className="all-referrals-section">
            <div className="all-referrals-header">
              <h2 className="section-title">All referrals</h2>
            </div>
            <div className="controls-row">
              <div className="search-control">
                <label htmlFor="search-referrals">Search referrals</label>
                <input
                  id="search-referrals"
                  aria-label="Search referrals"
                  type="search"
                  placeholder="Name or service…"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                    }
                  }}
                />
              </div>
              <div className="sort-control">
                <label htmlFor="sort-select">Sort by date</label>
                <select id="sort-select" value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="desc">Newest first</option>
                  <option value="asc">Oldest first</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading-state">Loading referrals...</div>
            ) : (
              <>
                <ReferralTable
                  referrals={rows}
                  onRowClick={(id) => navigate(`/referral/${id}`)}
                />

                <div className="table-footer">
                  <span>
                    Showing {startIndex + 1}–{Math.min(startIndex + 10, referrals.length)} of {referrals.length} entries
                  </span>
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                </div>
              </>
            )}
          </section>
        </section>
      </main>
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <strong>Go Business</strong>
          </div>
          <nav aria-label="Footer" className="footer__nav">
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </nav>
          <p className="footer__copyright">© 2024 Go Business, Inc.</p>
        </div>
      </footer>
    </>
  )
}

export default DashboardPage
