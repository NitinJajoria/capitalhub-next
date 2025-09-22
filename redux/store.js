import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { setupListeners } from "@reduxjs/toolkit/query";

// Import reducers and Apis
import authReducer from "@/redux/slices/authSlice.js";
import { authApi } from "@/redux/api/authApi.js";
import { exploreApi } from "@/redux/api/exploreApi.js";
import { postApi } from "@/redux/api/postApi.js";
import { connectionApi } from "@/redux/api/connectionApi.js";
import { userApi } from "@/redux/api/userApi.js";
import { startupApi } from "@/redux/api/startupApi.js";
import { meetingApi } from "@/redux/api/meetingsApi.js";

const persistConfig = {
	key: "root",
	storage,
	whitelist: ["auth"],
};

const rootReducer = combineReducers({
	auth: authReducer,
	[authApi.reducerPath]: authApi.reducer,
	[exploreApi.reducerPath]: exploreApi.reducer,
	[postApi.reducerPath]: postApi.reducer,
	[connectionApi.reducerPath]: connectionApi.reducer,
	[userApi.reducerPath]: userApi.reducer,
	[startupApi.reducerPath]: startupApi.reducer,
	[meetingApi.reducerPath]: meetingApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({ serializableCheck: false }).concat(
			authApi.middleware,
			exploreApi.middleware,
			postApi.middleware,
			connectionApi.middleware,
			userApi.middleware,
			startupApi.middleware,
			meetingApi.middleware
		),
});

setupListeners(store.dispatch);
export const persistor = persistStore(store);
