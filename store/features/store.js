"use client";
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./user/userSlice";
import chatReducer from "./chat/chatSlice";
import designReducer from "./design/designSlice";
import oneLinkReducer from "./oneLink/oneLinkSlice";
import adminReducer from "./admin/slice";
import sidebarReducer from './design/sidebarSlice';

//check code

export const store = configureStore({
  reducer: {
    user: userReducer,
    chat: chatReducer,
    design: designReducer,
    onelink: oneLinkReducer,
    admin: adminReducer,
    sidebar: sidebarReducer,
  },
});
