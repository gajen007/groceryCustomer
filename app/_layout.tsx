import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import "react-native-reanimated";
import { Provider } from "react-redux";
import { persistStore } from "redux-persist";
import { PersistGate } from "redux-persist/integration/react";
import FloatingButtons from "./components/FloatingButtons";
import { store } from "./redux/store";
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default function RootLayout() {
  let persistor = persistStore(store);
  return (
        <Provider store={store}>
      <PersistGate persistor={persistor}>
        <View style={styles.container}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="/" options={{ headerShown: false }} />
          <Stack.Screen
            name="/pages/SignUp"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="/pages/Login"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="/pages/DetailedCart"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="/pages/MyOrders"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="/pages/MyOrders/SingleOrder"
            options={{ headerShown: false }}
          />
        </Stack>
        <FloatingButtons targetRoute="login"/>
        </View>
      </PersistGate>
      </Provider>

  );
}
