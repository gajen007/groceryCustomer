import { login, setAuthToken } from "@/app/redux/auth";
import { useRouter } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import { ApiEndPoint } from "../globals/ApiEndPoint";
import validateEmail from "../globals/ValidateEmail";

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    marginRight: 5,
    marginTop: 90,
    paddingTop: 10,
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    marginVertical: 10,
  },
  inputContainer: {
    marginVertical: 10,
    marginLeft: 10,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    color: "#466E2C",
  },
  inputStyle: {
    height: 50,
    fontSize: 20,
    padding: 5,
    marginLeft: 10,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#466E2C",
    borderRadius: 5,
    color: "#466E2C",
  },
  loginButton: {
    borderColor: "#466E2C",
    borderWidth: 1,
    backgroundColor: "#466E2C",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 10,
  },
  loadingButton:{
    borderColor: "#4a5881",
    borderWidth: 1,
    backgroundColor: "#4a5881",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginLeft: 10,
    marginRight: 10,
    marginBottom: 10,
  },
  loadingButtonText: {
    color: "rgb(102, 243, 8)",
    fontSize: 20,
    fontWeight: "bold",
  },
  loginButtonText: {
    color: "#f3e308ff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default function Page() {
  const [userName, setUsername] = useState<string>("");
  const [passWord, setPassword] = useState<string>("");
  const dispatch = useDispatch();
  const router = useRouter();
  const [clickable,setClickable] = useState<boolean>(true);
  
  const loginForm = async() => {
    if(userName!==""&&passWord!==""){
      if (validateEmail(userName)) {
            setClickable(false);
try {
  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: `
        mutation Login {
          login(input: {
            username: "${userName}",
            password: "${passWord}"
          }) {
            authToken
            user {
              id
              name
              email
            }
          }
        }
      `,
    }),
  });

  const result = await response.json();

  if (result.errors) {
    Alert.alert("Login Failed", result.errors[0].message || "Incorrect Email &/or Password!");
    setClickable(true);
    return null;
  }

  const { authToken, user } = result.data.login;

  dispatch(setAuthToken(authToken));
  await SecureStore.setItemAsync('auth-token', authToken);
  dispatch(login({
    uEmail: user.email,
    uName: user.name,
  }));
  Alert.alert("Logged in!");
  router.push("/");

} catch (error) {
  console.error("Login error:", error);
  Alert.alert("Error", "Could not reach the server.");
  setClickable(true);
  return null;
}
  }
  else{
    Alert.alert("Not a valid Email!");
  }
    }
    else{
        Alert.alert("Empty Username and/or Password!");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          inputMode="email"
          value={userName}
          onChangeText={(uN) => setUsername(uN)}
          style={styles.inputStyle}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Password</Text>
        <TextInput
          secureTextEntry={true}
          value={passWord}
          onChangeText={(pW) => setPassword(pW)}
          style={styles.inputStyle}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Pressable disabled={!clickable} onPress={() => loginForm()} style={clickable?styles.loginButton:styles.loadingButton}>
          <Text style={clickable?styles.loginButtonText:styles.loadingButtonText}>
            {
              clickable?"Login":"Loading..."
            }
          </Text>
        </Pressable>
      </View>
    </View>
  );
}