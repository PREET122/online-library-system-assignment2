import { Link, useLocation } from 'react-router-dom'

function NotFoundPage() {
  const location = useLocation()

  return (
    <section className="not-found">
      <h1>404 - Page Not Found</h1>
      {/* The wrong route is shown on screen because the assignment asks for it. */}
      <p className="page-copy">
        The route <strong>{location.pathname}</strong> does not exist in this app.
      </p>
      <Link className="home-link" to="/">
        Go Back Home
      </Link>
    </section>
  )
}

export default NotFoundPage
