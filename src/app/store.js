import { configureStore } from '@reduxjs/toolkit'
import itemReducer from './slices/itemsSlice'
import userReducer from './slices/usersSlice'

export const store = configureStore({
    reducer: {
        item: itemReducer,
        user: userReducer
    }
})