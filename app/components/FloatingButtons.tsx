import { logout, selectCartCount, selectLoginStatus, setCartCount } from "@/app/redux/auth";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faHouse, faList, faLock, faLockOpen, faShoppingCart, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { useEffect } from 'react';
import { Alert, Pressable, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from "react-redux";
import { ApiEndPoint } from '../globals/ApiEndPoint';

interface floatingButtonProps {
  targetRoute: string;
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    bottom: 200,
    right: 30,
    width: 60,
    height: 300,
    borderRadius: 30,
    backgroundColor: '#f3e308ff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    zIndex: 999,
  },
  floatingButton:{
    display:'flex',
    flexDirection:'row',
    marginTop:10,
    marginBottom:10,
    borderColor:'#466E2C',
    borderWidth:1,
    borderRadius: 30,
    padding:5,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    lineHeight: 30,
  },
});

export default function FloatingButtons({targetRoute}:floatingButtonProps){
  const cartCount = useSelector(selectCartCount);
  const loginStatus = useSelector(selectLoginStatus);
  const dispatch = useDispatch();

  const logoutProcess = () => {
    dispatch(logout());
    router.push("/");
  };

const setCartItemsCount = async ()=>{
        const query = `
        query GetCart {
  cart {
    contents {
      nodes {
        key
        quantity
        total
        product {
          node {
            id
            databaseId
            name
            description
            image {
              sourceUrl
            }
          }
        }
      }
    }
    total
    subtotal
  }
}
        `;
  const session = await SecureStore.getItemAsync('woo-session');

  const response = await fetch(ApiEndPoint,{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
    },
    body: JSON.stringify({ query }),
  });

  // Capture the session token if the server sends a new one
  const newSession = response.headers.get('woocommerce-session');
  if (newSession) {
        await SecureStore.setItemAsync('woo-session', newSession);
  }
    const result = await response.json();
      dispatch(setCartCount(result.data.cart.contents.nodes.length));
  };

  const routeToCart = ()=>{
    if (cartCount>0) {
      router.push("/pages/DetailedCart");
    }
    else{
      Alert.alert("No items in Cart!");
    }
  };

  useEffect(() => {
    setCartItemsCount();
  }, []);

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.outer}>
      {
        loginStatus?<>
      <Pressable onPress={()=>routeToCart()} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faShoppingCart as IconProp}
            size={30}
            color={cartCount>0?"#466E2C":"#000000"} 
          />
      </Pressable>
      <Pressable onPress={()=>{router.push("/pages/MyOrders");}} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faList as IconProp}
            size={30}
            color="#466E2C"
          />
      </Pressable>
      <Pressable onPress={()=>logoutProcess()} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faLock as IconProp}
            size={30}
            color="rgb(243, 75, 8)"
          />
      </Pressable>
        </>:<><Pressable onPress={()=>{router.push("/pages/SignUp");}} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faUser as IconProp}
            size={30}
            color="#466E2C"
          />
      </Pressable>
      <Pressable onPress={()=>{router.push("/pages/Login");}} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faLockOpen as IconProp}
            size={30}
            color="#466E2C"
          />
      </Pressable></>
      }
      <Pressable onPress={()=>{router.push("/");}} style={styles.floatingButton}>
        <FontAwesomeIcon
            icon={faHouse as IconProp}
            size={30}
            color="#466E2C"
          />
      </Pressable>
    </TouchableOpacity>
  );
}

  





          
