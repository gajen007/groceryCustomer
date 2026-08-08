import { logout, selectLoginStatus } from "@/app/redux/auth";
import { getCartData } from "@/app/redux/cartSlice";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faHouse, faList, faLock, faLockOpen, faShoppingCart, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from "react-redux";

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

export default function FloatingButtons(){
const cartData = useSelector(getCartData);
const itemsInCart = cartData?.length ?? 0; // Derive directly — no useState, no useEffect needed
  const loginStatus = useSelector(selectLoginStatus);
  const dispatch = useDispatch();

  const logoutProcess = () => {
    dispatch(logout());
    router.push("/");
  };

  const routeToCart = ()=>{
    if (itemsInCart>0) {
      router.push("/pages/DetailedCart");
    }
    else{
      Alert.alert("No items in Cart!");
    }
  };

  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.outer}>
      {
        loginStatus?<>
<Pressable onPress={routeToCart} style={styles.floatingButton}>
  <FontAwesomeIcon
    icon={faShoppingCart as IconProp}
    size={30}
    color={itemsInCart > 0 ? "#466E2C" : "#000000"}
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

  





          
