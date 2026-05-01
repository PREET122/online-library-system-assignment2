import { createSlice, nanoid } from '@reduxjs/toolkit'
import { initialBooks } from '../data/initialBooks'

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    items: initialBooks,
  },
  reducers: {
    // New books are added at the start so they appear first on the browse page.
    addBook: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(bookData) {
        return {
          payload: {
            id: nanoid(),
            popular: false,
            ...bookData,
          },
        }
      },
    },
  },
})

export const { addBook } = booksSlice.actions
export default booksSlice.reducer
