import { createSlice } from "@reduxjs/toolkit";


const UserSlice = createSlice({
    name: "user",
    initialState: {
        name: "",
        email: "",
        mobile:"",
        password: "",
    },
    reducers: {
        adduser: (state, action) => {
            const {name, email, mobile,password } = action.payload
             state.name = name;
             state.email = email;
             state.mobile = mobile;
             state.password = password;

        },
        deluser: (state) => {
             state.name = '';
             state.email = '';
             state.mobile = '';
             state.password = '';
        }
    }
})


 export const { adduser,deluser } =  UserSlice.actions;

export default UserSlice.reducer