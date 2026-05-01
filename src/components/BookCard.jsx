import { Link } from 'react-router-dom'

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-card__top">
        <span className="book-card__category">{book.category}</span>
        <span className="book-card__rating">Rating: {book.rating}</span>
      </div>
      <h3>{book.title}</h3>
      <p className="book-card__author">by {book.author}</p>
      <p>{book.description}</p>
      <Link className="card-link" to={`/book/${book.id}`}>
        View Details
      </Link>
    </article>
  )
}

export default BookCard
