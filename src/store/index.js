import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";
import questionReducer from './questionSlice';

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    questions: questionReducer,
  },
});

export default store;
