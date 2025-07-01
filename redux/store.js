import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import { setupListeners } from "@reduxjs/toolkit/query";

// Import reducers and Apis
import authReducer from "@/redux/slices/authSlice.js";
import { authApi } from "@/redux/api/authApi.js";
import { exploreApi } from "@/redux/api/exploreApi.js";

const persistConfig = {
	key: "root",
	storage,
	whitelist: ["auth"],
};

const rootReducer = combineReducers({
	auth: authReducer,
	[authApi.reducerPath]: authApi.reducer,
	[exploreApi.reducerPath]: exploreApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
	reducer: persistedReducer,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({ serializableCheck: false }).concat(
			authApi.middleware,
			exploreApi.middleware
		),
});

setupListeners(store.dispatch);
export const persistor = persistStore(store);
