import { selectUserEmail, selectUserName } from "@/app/redux/auth";
import { flushCart, getCartData, removeFromCart } from "@/app/redux/cartSlice";
import ScrollableCard from "@/components/ScrollableCard";
import { ApiEndPoint, CartItem } from "@/globals";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import DateTimePicker, { DateTimePickerEvent, } from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import CartItemComponent from "./CartItemComponent";

const styles = StyleSheet.create({
  column: {
    flexDirection: "column",
  },
  columnReverse: {
    flexDirection: "column-reverse",
  },
  footer: {
    flexDirection: "row",
    marginBottom: 50,
  },
  inputRow: {
    flexDirection: "row",
    marginTop: 2,
    marginLeft: 5,
    padding: 2,
  },
  cartItemsContainer: {
    flexDirection: "column",
  },
  checkoutButton: {
    flexDirection: "column",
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
  checkoutButtonText: {
    color: "#f3e308ff",
    fontSize: 20,
    fontWeight: "bold",
  },
  sendOrderButton: {
    borderColor: "#466E2C",
    borderWidth: 1,
    backgroundColor: "#466E2C",
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    marginLeft: 10,
    marginBottom: 10,
  },
  sendOrderButtonText: {
    color: "#f3e308ff",
    fontSize: 20,
  },
  editCardButton: {
    borderColor: "#0914b0ff",
    borderWidth: 1,
    backgroundColor: "#0914b0ff",
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    marginLeft: 10,
    marginBottom: 10,
  },
  editCardButtonText: {
    color: "#f3e308ff",
    fontSize: 20,
  },
  selectPickupTimeButton: {
    borderColor: "#466E2C",
    borderWidth: 1,
    backgroundColor: "#466E2C",
    padding: 5,
    borderRadius: 5,
    alignItems: "center",
    marginLeft: 10,
    marginBottom: 10,
  },
  selectPickupTimeButtonText: {
    color: "#f3e308ff",
    fontSize: 20,
  },
  totalValueContainer: {
    margin: 5,
    borderWidth: 1,
    borderColor: "#466E2C",
    borderRadius: 5,
    padding: 5,
  },
  totalValueStyle: {
    fontSize: 20,
    color: "#466E2C",
    fontWeight: "bold",
  },
  inputContainer: {
    marginVertical: 7,
    marginLeft: 10,
  },
  inputTimeContainer: {
    marginVertical: 7,
    marginLeft: 5,
    marginRight: 10,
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
  modeButtonContainer:{
    flexDirection:'row',
    marginVertical: 7,
    marginLeft: 5,
    marginRight: 10,
  },
  modeButton:{
    margin:5,
    padding:7,
    borderRadius: 2.5,
  },
  modeText:{
    fontSize: 15,
  },
});

export default function DetailedCart() {
  const dispatch = useDispatch();
  const cartData = useSelector(getCartData);
  const [totalValue, setTotalValue] = useState<number>(0.0);
  const [orderSubmission, setOrderSubmission] = useState(false);
  const customerName = useSelector(selectUserName)?? "";
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const customerEmail = useSelector(selectUserEmail)?? "";
  const [serveType,setServeType] = useState<string>("pickUp");
  const [chosenDate, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [clickable,setClickable] = useState<boolean>(true);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShow(Platform.OS === "ios");
    if (Platform.OS === "android") {
      setShow(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleShowPicker = () => {
    Keyboard.dismiss();
    setTimeout(() => {
      setShow(true);
    }, 100);
  };

const calculateTotal = (data = cartData) => {
  if (!data) return;
  const t = data.reduce((sum: number, item: CartItem) => {
    return sum + item.itemValue * item.itemCount;
  }, 0);
  setTotalValue(Math.round(t * 100) / 100);
};

  const proceedThisItemRemoval = (itemID: number) => {
    Alert.alert(
      "Remove Cart-Item",
      "Remove this from Cart ?",
      [
        {
          text: "Cancel",
          style: "cancel", // On iOS, this makes the text bold or distinct
          onPress: () => console.log("Deletion cancelled"),
        },
        {
          text: "Delete",
          style: "destructive", // On iOS, this makes the text red
          onPress: () => {
            dispatch(removeFromCart(itemID));
          },
        },
      ],
      { cancelable: true }, // Allows tapping outside the box to dismiss (Android)
    );
  };

  const sendOrder = async () => {
    if (!cartData?.length) return;
    if (customerPhone!=="") {
      if (serveType==="delivery"&&customerAddress==="") {
        Alert.alert("Address is required for Delivery!");
        console.log("Address is required for Delivery!");
      }
      else{
        setClickable(false);
      const response = await fetch(ApiEndPoint+"submitOrder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customerName:customerName,
        customerPhone:customerPhone,
        customerAddress:customerAddress,
        customerEmail:customerEmail,
        encodedData:JSON.stringify(cartData),
        serveType:serveType,
        serveTime:chosenDate.toString()
      }),
    });
    const result = await response.json();
    console.log(result);
    Alert.alert(result.message);
    if (result.result) {
          dispatch(flushCart());
          router.push("/")
    } else {
      Alert.alert("Unable to send this Order!");
      console.log(result.error);
    }
      }
    }
    else{
      Alert.alert("Phone Number is required!");
    }
  };

  useEffect(() => {
    calculateTotal();
  }, [cartData]);

  return (
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
      <ScrollableCard
        cardTitle="Items in Cart"
        themeColor="#466E2C"
        cardTitleColor="#f3e308ff"
        headerTextFontSize={20}
        marginTop={90}
        closeCard={()=>router.push("/")}
      >
        {Array.isArray(cartData) &&
          cartData.map((item: CartItem) => {
            return (
              <CartItemComponent
                key={item.itemID.toString()}
                itemID={item.itemID}
                passingCartItemID={() => proceedThisItemRemoval(item.itemID)}
                itemImage={item.itemImage}
                itemName={item.itemName}
                itemValue={item.itemValue}
                itemCount={item.itemCount}
              />
            );
          })}
      </ScrollableCard>
      <View style={styles.totalValueContainer}>
        <Text style={styles.totalValueStyle}>Total Value: ${totalValue}</Text>
      </View>

      <View>
        {cartData?.length > 0 && !orderSubmission ? (
          <View style={styles.column}>
            <Pressable
              onPress={() => setOrderSubmission(true)}
              style={styles.checkoutButton}
            >
              <Text style={styles.checkoutButtonText}>
                Checkout{" "}
                <FontAwesomeIcon
                  icon={faShoppingCart as IconProp}
                  size={20}
                  color="#f3e308ff"
                />
              </Text>
            </Pressable>
          </View>
        ) : null}
      </View>
      {orderSubmission ? (
        <View style={styles.column}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>For :{customerName}</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(text) => setCustomerPhone(text)}
              placeholder="Phone Number"
              placeholderTextColor="#7A7877"
            />
          </View>



          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email:{customerEmail}</Text>
          </View>
          <View style={styles.modeButtonContainer}>
            <Text style={styles.inputLabel}>Mode</Text>
          <Pressable style={[styles.modeButton, { backgroundColor: serveType === "delivery" ? '#466E2C' : '#4a5881' }]} disabled={serveType==="pickUp"} onPress={()=>setServeType("pickUp")}>
            <Text style={[styles.modeText,{color: serveType === "pickUp" ? '#f3e308ff' : '#ffffff'}]}>PickUp</Text>
          </Pressable>
          <Pressable style={[styles.modeButton, { backgroundColor: serveType === "pickUp" ? '#466E2C' : '#4a5881' }]} disabled={serveType==="delivery"} onPress={()=>setServeType("delivery")}>
            <Text style={[styles.modeText,{color: serveType === "delivery" ? '#f3e308ff' : '#ffffff'}]}>Delivery</Text>
          </Pressable>
          </View>
{
  serveType==="delivery"&&
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Address</Text>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(text) => setCustomerAddress(text)}
              placeholder="Address for Delivery"
              placeholderTextColor="#7A7877"
            />
          </View>
}
          <View style={styles.inputTimeContainer}>
            <Text style={styles.inputLabel}>
              Select Pickup-Time{" "}
              {chosenDate.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Text>
            <Pressable
              onPress={handleShowPicker}
              style={styles.selectPickupTimeButton}
            >
              <Text style={styles.selectPickupTimeButtonText}>Select Time</Text>
            </Pressable>
            {show && (
              <DateTimePicker
                value={chosenDate}
                mode="time" // This makes it a Time picker instead of Date
                is24Hour={true}
                display={Platform.OS === "ios" ? "spinner" : "default"}
                onChange={onDateChange}
              />
            )}
          </View>

          <View style={styles.footer}>
            
        <Pressable disabled={!clickable} onPress={sendOrder} style={clickable?styles.sendOrderButton:styles.loadingButton}>
          <Text style={clickable?styles.sendOrderButtonText:styles.loadingButtonText}>
            {
              clickable?"Send Order":"Loading..."
            }
          </Text>
        </Pressable>

        <Pressable disabled={!clickable} onPress={() => setOrderSubmission(false)} style={clickable?styles.editCardButton:styles.loadingButton}>
          <Text style={clickable?styles.editCardButtonText:styles.loadingButtonText}>
            {
              clickable?"Edit Cart":"Loading..."
            }
          </Text>
        </Pressable>



          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}