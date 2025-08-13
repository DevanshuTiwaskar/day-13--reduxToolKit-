import { configureStore } from '@reduxjs/toolkit'
import CounterReducers from '../Features/CounterSlics'
import  userReducer  from '../Features/UserSlice'

export const store = configureStore({
  reducer:{
    counter: CounterReducers,
    user: userReducer
  }
  
  
})