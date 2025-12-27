import { configureStore } from '@reduxjs/toolkit'

// Import your slices here
// import exampleReducer from '@/shared/slices/exampleSlice'

export const store = configureStore({
  reducer: {
    // Add your reducers here
    // example: exampleReducer,
  },
})

export default store
