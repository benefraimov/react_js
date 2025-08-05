import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { createItem, deleteItem, fetchItems } from '../../api/items';

export const getItemsThunk = createAsyncThunk('items/getItems',
    async (_, { rejectWithValue }) => {
        try {
            const data = await fetchItems()
            localStorage.setItem("items", JSON.stringify(data))
            return data;
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
);

export const createItemThunk = createAsyncThunk('items/createItem',
    async (item, { rejectWithValue }) => {
        try {
            const data = await createItem(item)
            return data;
        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
);

export const deleteItemThunk = createAsyncThunk('items/deleteItem', async (itemId, { rejectWithValue }) => {
    try {
        await deleteItem(itemId)
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

const itemSlice = createSlice({
    name: "item",
    initialState: {
        items: [],
        statusFetch: 'idle', // 'idle' | 'loading' | 'success' | 'failed'
        statusDelete: 'idle', // 'idle' | 'loading' | 'success' | 'failed'
        statusCreate: 'idle', // 'idle' | 'loading' | 'success' | 'failed'
        error: null
    },
    reducers: {
        // synchronous actions
        // פעולות סינכרוניות
        changeStatus: (state, action) => {
            state.statusFetch = action.payload;// "idle" | "loading" | "success" | "failed"
        }
    },
    extraReducers: (builder) => {
        builder
            // handling getItems - טיפול בשליפת הפריטים
            .addCase(getItemsThunk.pending, (state) => {
                state.statusFetch = 'loading';
            })
            .addCase(getItemsThunk.fulfilled, (state, action) => {
                state.statusFetch = 'success';
                state.items = action.payload; // payload = return values/data/items
            })
            .addCase(getItemsThunk.rejected, (state, action) => {
                state.statusFetch = 'failed';
                state.error = action.payload;
            })
            // handling delete item - טיפול במחיקת פריט
            .addCase(deleteItemThunk.pending, (state) => {
                state.statusDelete = "loading"
            })
            .addCase(deleteItemThunk.fulfilled, (state) => {
                state.statusDelete = "success";
                // state.statusFetch = "idle";
            })
            .addCase(deleteItemThunk.rejected, (state) => {
                state.statusDelete = "failed"
            })
            // handling creating an item = מטפלים ביצירת מוצר חדש
            .addCase(createItemThunk.pending, (state) => {
                state.statusCreate = "loading"
            })
            .addCase(createItemThunk.fulfilled, (state) => {
                state.statusCreate = "success"
                state.statusFetch = "idle"
            })
            .addCase(createItemThunk.rejected, (state, action) => {
                state.statusCreate = "failed";
                state.error = action.payload
            })
    }
})

export const { changeStatus } = itemSlice.actions
export default itemSlice.reducer;