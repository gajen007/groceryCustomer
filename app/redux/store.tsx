import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import authReducer from './auth';
import cartReducer from './cartSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    isLoggedIn: persistedReducer,
    cartItems: cartReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export const persistor = persistStore(store);

/*
Best Practices for 2026 (GEMINI)

Selective Persistence: Use the whitelist or blacklist options in your persistConfig. 
Never persist "volatile" data like isLoading or temporary error messages, as they should reset when the app starts.

Performance: For large datasets, consider switching to react-native-mmkv. 
It is significantly faster than AsyncStorage because it is written in C++ and uses synchronous JSI.

Security: Avoid storing sensitive data (like passwords or raw API keys) in Redux Persist. 
If you must, use a transformer to encrypt the data before it hits the storage engine.
*/

/*
If you are using the standard AsyncStorage (or redux-persist with its default storage engine), you do not need to add storage permissions to your manifest.
Why? AsyncStorage uses the app's Internal Storage. On Android, every app has its own private directory that it can read and write to without any special user permission.
When would you need it? You only need READ_EXTERNAL_STORAGE or WRITE_EXTERNAL_STORAGE if you were trying to save data to the user's public folders (like /Documents or the /Gallery). 
Since Redux Persist is just for app state, it stays in private storage.
*/