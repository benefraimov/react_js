import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUserProfile, loginUser, logoutUser, registerUser } from "../../api/user";

export const registerUserThunk = createAsyncThunk('user/register', async (userData, { rejectWithValue }) => {
    try {
        const data = await registerUser(userData)
        // נשמור את TOKEN ב localstorage
        localStorage.setItem("userToken", data.token)
        // נשמור את הפרטים של המשתמש ללא הסיסמא
        localStorage.setItem("userInfo", JSON.stringify(data.user))
        return data;
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

export const loginUserThunk = createAsyncThunk('user/login', async (userData, { rejectWithValue }) => {
    try {
        const data = await loginUser(userData)
        localStorage.setItem("userToken", data.token)
        localStorage.setItem("userInfo", JSON.stringify(data.user))
        return data;
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

export const logoutUserThunk = createAsyncThunk('user/logout', async (_, { rejectWithValue }) => {
    try {
        await logoutUser()
        localStorage.removeItem("userToken")
        localStorage.removeItem("userInfo")
        return true;
    } catch (error) {
        return rejectWithValue(error.message)
    }
})

export const getUserProfileThunk = createAsyncThunk('user/getUserProfile', async (_, { rejectWithValue, getState }) => {
    try {
        const token = getState().user.userToken || localStorage.getItem("userToken")
        if (!token) {
            throw new Error("No token found!")
        }
        const data = await getUserProfile(token);
        return data;
    } catch (error) {
        localStorage.removeItem("userToken")
        localStorage.removeItem("userInfo")
        return rejectWithValue(error.message)
    }
})

// נפנה לסטוראז הלוקאלי ונבקש ממנו את הפרטים, טעינה ראשונית
const userToken = localStorage.getItem("userToken") || null;
const userInfo = localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null
const authState = userInfo ? 'success' : 'idle'

const userSlice = createSlice({
    name: "user",
    initialState: {
        userToken: userToken,
        userInfo: userInfo,
        statusAuth: authState,// 'idle' | 'loading' | 'success' | 'failed'
        statusProfile: "idle",// 'idle' | 'loading' | 'success' | 'failed'
        error: null
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder
            // register builder cases
            .addCase(registerUserThunk.pending, (state) => {
                state.statusAuth = "loading"
                state.error = null
            })
            .addCase(registerUserThunk.fulfilled, (state, action) => {
                state.statusAuth = "success"
                state.userInfo = action.payload.user
                state.userToken = action.payload.token
            })
            .addCase(registerUserThunk.rejected, (state, action) => {
                state.statusAuth = "failed"
                state.error = action.payload
                state.userInfo = null
                state.userToken = null
            })
            // login builder cases
            .addCase(loginUserThunk.pending, (state) => {
                state.statusAuth = "loading"
                state.error = null
            })
            .addCase(loginUserThunk.fulfilled, (state, action) => {
                state.statusAuth = "success"
                state.userInfo = action.payload.user
                state.userToken = action.payload.token
            })
            .addCase(loginUserThunk.rejected, (state, action) => {
                state.statusAuth = "failed"
                state.error = action.payload
                state.userInfo = null
                state.userToken = null
            })
            // logout builder cases
            .addCase(logoutUserThunk.fulfilled, (state, action) => {
                state.statusAuth = "idle"
                state.userInfo = null
                state.userToken = null
                state.error = null
            })
            .addCase(logoutUserThunk.rejected, (state, action) => {
                state.error = action.payload
            })
            // get user profile builder cases
            .addCase(getUserProfileThunk.pending, (state) => {
                state.statusProfile = "loading"
                state.error = null
            })
            .addCase(getUserProfileThunk.fulfilled, (state, action) => {
                state.statusProfile = "success"
                state.userInfo = action.payload.user
                state.userToken = action.payload.token
            })
            .addCase(getUserProfileThunk.rejected, (state, action) => {
                state.statusProfile = "failed"
                state.error = action.payload
                state.userInfo = null
                state.userToken = null
            })
    }
})

export default userSlice.reducer