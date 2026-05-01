import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'

function BookDetailsPage() {
  const { bookId } = useParams()
  const books = useSelector((state) => state.books.items)
  // The selected book is found by matching the id from the URL.
  const selectedBook = books.find((book) => book.id === bookId)

  if (!selectedBook) {
    return (
      <section className="book-details">
        <h2 className="page-title">Book Not Found</h2>
        <p className="page-copy">The book you are looking for is not available.</p>
        <Link className="back-link" to="/books">
          Back to Browse
        </Link>
      </section>
    )
  }

  return (
    <section className="book-details">
      <div className="book-details__meta">
        <span className="book-details__badge">{selectedBook.category}</span>
        <span className="book-details__badge">Rating: {selectedBook.rating}</span>
      </div>
      <h2 className="book-details__title">{selectedBook.title}</h2>
      <p className="book-details__author">Author: {selectedBook.author}</p>
      <p>{selectedBook.description}</p>
      <Link className="back-link" to="/books">
        Back to Browse
      </Link>
    </section>
  )
}

export default BookDetailsPage
