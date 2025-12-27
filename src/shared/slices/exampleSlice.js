import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: null,
  loading: false,
  error: null,
}

const exampleSlice = createSlice({
  name: 'example',
  initialState,
  reducers: {
    setData: (state, action) => {
      state.data = action.payload
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    reset: () => initialState,
  },
})

export const { setData, setLoading, setError, reset } = exampleSlice.actions

// Selectors
export const selectData = state => state.example.data
export const selectLoading = state => state.example.loading
export const selectError = state => state.example.error

export default exampleSlice.reducer
