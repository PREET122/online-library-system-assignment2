import { configureStore } from '@reduxjs/toolkit'
import booksReducer from './booksSlice'

// The Redux store is small here because the assignment only needs one main list.
export const store = configureStore({
  reducer: {
    books: booksReducer,
  },
})
