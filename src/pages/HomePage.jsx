import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import BookCard from '../components/BookCard'
import { categories } from '../data/initialBooks'

function HomePage() {
  const books = useSelector((state) => state.books.items)
  // Only a few books are shown here so the home page stays simple.
  const popularBooks = books.filter((book) => book.popular).slice(0, 4)

  return (
    <section>
      <div className="hero-section">
        <div>
          <h2>Welcome to the Online Library</h2>
          <p>
            Browse books by category, check book details, and add new books to the
            collection using a simple React and Redux app.
          </p>
        </div>

        <div className="hero-box">
          <strong>Book Categories</strong>
          <div className="category-list">
            {categories
              .filter((category) => category !== 'All')
              .map((category) => (
                <Link key={category} className="category-item" to={`/books/${category}`}>
                  {category}
                </Link>
              ))}
          </div>
        </div>
      </div>

      <div className="section-block">
        <h3 className="section-title">Popular Books</h3>
        <p className="section-copy">
          These books are shown on the home page as featured picks.
        </p>
        <div className="book-grid">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomePage
