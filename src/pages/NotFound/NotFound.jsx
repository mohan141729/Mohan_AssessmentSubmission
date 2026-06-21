import { Link } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <h1>404</h1>
        <p>Page not found</p>
        <Link to="/">Back to dashboard</Link>
      </div>
    </main>
  )
}

export default NotFound
