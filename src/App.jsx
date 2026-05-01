import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import AddBookPage from './pages/AddBookPage'
import BookDetailsPage from './pages/BookDetailsPage'
import BrowseBooksPage from './pages/BrowseBooksPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main app pages use the shared layout with the header. */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/books" element={<BrowseBooksPage />} />
          <Route path="/books/:category" element={<BrowseBooksPage />} />
          <Route path="/book/:bookId" element={<BookDetailsPage />} />
          <Route path="/add-book" element={<AddBookPage />} />
        </Route>
        {/* The 404 page is outside the layout so it does not show the header. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
