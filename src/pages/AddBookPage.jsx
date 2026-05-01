import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { addBook } from '../store/booksSlice'

const emptyForm = {
  title: '',
  author: '',
  category: 'Fiction',
  rating: '',
  description: '',
}

function AddBookPage() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // This validation keeps the rules simple and easy to follow.
  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required.'
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author is required.'
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required.'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required.'
    }

    if (!formData.rating.trim()) {
      newErrors.rating = 'Rating is required.'
    } else {
      const ratingValue = Number(formData.rating)
      if (Number.isNaN(ratingValue) || ratingValue < 1 || ratingValue > 5) {
        newErrors.rating = 'Rating must be a number between 1 and 5.'
      }
    }

    return newErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    dispatch(
      addBook({
        ...formData,
        rating: Number(formData.rating).toFixed(1),
      }),
    )

    setFormData(emptyForm)
    navigate('/books')
  }

  return (
    <section className="form-card">
      <h2 className="page-title">Add a New Book</h2>
      <p className="page-copy">
        Fill out the form below to add a book to the library list.
      </p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label htmlFor="title">
          Book Title
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter the title"
          />
          {errors.title ? <span className="error-text">{errors.title}</span> : null}
        </label>

        <label htmlFor="author">
          Author
          <input
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter the author name"
          />
          {errors.author ? <span className="error-text">{errors.author}</span> : null}
        </label>

        <label htmlFor="category">
          Category
          <select id="category" name="category" value={formData.category} onChange={handleChange}>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Mystery">Mystery</option>
            <option value="Fantasy">Fantasy</option>
          </select>
          {errors.category ? <span className="error-text">{errors.category}</span> : null}
        </label>

        <label htmlFor="rating">
          Rating
          <input
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Example: 4.3"
          />
          {errors.rating ? <span className="error-text">{errors.rating}</span> : null}
        </label>

        <label htmlFor="description">
          Description
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write a short description"
          />
          {errors.description ? (
            <span className="error-text">{errors.description}</span>
          ) : null}
        </label>

        <button className="submit-button" type="submit">
          Add Book
        </button>
      </form>
    </section>
  )
}

export default AddBookPage
