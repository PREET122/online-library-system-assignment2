import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import BookCard from '../components/BookCard'
import { categories } from '../data/initialBooks'

function BrowseBooksPage() {
  const { category } = useParams()
  const [searchText, setSearchText] = useState('')
  const books = useSelector((state) => state.books.items)

  // The category comes from the route, so /books/Sci-Fi will filter the list.
  const booksByCategory = category
    ? books.filter((book) => book.category.toLowerCase() === category.toLowerCase())
    : books

  const filteredBooks = booksByCategory.filter((book) => {
    const searchValue = searchText.toLowerCase()

    return (
      book.title.toLowerCase().includes(searchValue) ||
      book.author.toLowerCase().includes(searchValue)
    )
  })

  return (
    <section>
      <div className="browse-tools">
        <div>
          <h2 className="page-title">Browse Books</h2>
          <p className="page-copy">
            Use the category links and search bar to find books in the library.
          </p>
        </div>

        <div className="category-pills">
          {categories.map((item) => {
            const isAll = item === 'All'
            const linkPath = isAll ? '/books' : `/books/${item}`
            const isActive = isAll ? !category : category?.toLowerCase() === item.toLowerCase()

            return (
              <Link
                key={item}
                className={`category-pill ${isActive ? 'active' : ''}`}
                to={linkPath}
              >
                {item}
              </Link>
            )
          })}
        </div>

        <label className="search-row" htmlFor="search-books">
          Search by title or author
          <input
            id="search-books"
            type="text"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Try typing a book title"
          />
        </label>
      </div>

      <div className="section-block">
        <h3 className="section-title">
          {category ? `${category} Books` : 'All Books'}
        </h3>
        <p className="section-copy">
          {filteredBooks.length} book{filteredBooks.length === 1 ? '' : 's'} found
        </p>

        <div className="book-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
          ) : (
            <p>No books match your search in this category.</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default BrowseBooksPage
