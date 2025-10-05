
import { createSlice } from "@reduxjs/toolkit"
const data = createSlice({
    name: 'datafetch',
    initialState: {
        email: '',
        password: '',
    },
    reducers: {
        setEmail: (state, action) => {
            state.email = action.payload
        },
        setPassword: (state, action) => {
            state.password = action.payload
        },
        setData: (state) => {
            state.email = '';
            state.password = '';
        }
    }

})

export default data.reducer
export const { setEmail, setPassword, setData } = data.actions