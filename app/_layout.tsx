import { getCurrentProduct } from "@/app/redux/ProductSlice";
import FloatingButtons from "@/components/FloatingButtons";
import ProductModal from "@/components/ProductModal";
import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import "react-native-reanimated";
import { Provider, useSelector } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import { store } from "./redux/store";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const persistor = persistStore(store); // move outside component to avoid recreating on each render

function AppLayout() {
  const chosenProduct = useSelector(getCurrentProduct); // ✅ now safely inside Provider

  return (
    <>
    {
      chosenProduct !== null ? <ProductModal/>:null
    }
    <View
      style={[
        styles.container,
        { opacity: chosenProduct !== null ? 0 : 1 },
        { backgroundColor: chosenProduct !== null ? "#36502f" : "none" },
      ]}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="/" options={{ headerShown: false }} />
        <Stack.Screen name="/pages/SignUp" options={{ headerShown: false }} />
        <Stack.Screen name="/pages/Login" options={{ headerShown: false }} />
        <Stack.Screen name="/pages/DetailedCart" options={{ headerShown: false }} />
        <Stack.Screen name="/pages/MyOrders" options={{ headerShown: false }} />
        <Stack.Screen name="/pages/MyOrders/SingleOrder" options={{ headerShown: false }} />
      </Stack>
      <FloatingButtons />
    </View>
    </>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <AppLayout />
      </PersistGate>
    </Provider>
  );
}