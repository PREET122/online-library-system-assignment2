import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <div>
        <p className="site-header__eyebrow">React Assignment 2</p>
        <h1>Online Library System</h1>
      </div>
      {/* These links help the user move between the required pages. */}
      <nav className="site-nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/books">Browse Books</NavLink>
        <NavLink to="/add-book">Add Book</NavLink>
      </nav>
    </header>
  )
}

export default Header
