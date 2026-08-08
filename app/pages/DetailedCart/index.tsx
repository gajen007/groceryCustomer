import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { flushCart, getCartData, removeFromCart } from "@/app/redux/cartSlice";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { StackActions, useNavigation } from "@react-navigation/native";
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
import CartItem from "./CartItem";

const styles = StyleSheet.create({
  column: {
    flexDirection: "column",
  },
  columnReverse: {
    flexDirection: "column-reverse",
  },
  footer: {
    display: "flex",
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
    display: "flex",
    flexDirection: "column",
  },
  checkoutButton: {
    display: "flex",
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
});

export default function DetailedCart() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const cartData = useSelector(getCartData);
  const [totalValue, setTotalValue] = useState<number>(0.0);
  const [orderSubmission, setOrderSubmission] = useState(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [serveType] = useState<string>("pickUp");

  //const [serveTime,setServeTime] = useState<string>("");
  const [chosenDate, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    // On Android, the picker closes itself. On iOS, it stays open.
    setShow(Platform.OS === "ios");
    if (Platform.OS === "android") {
      setShow(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleShowPicker = () => {
    // 2. Dismiss keyboard before showing picker
    Keyboard.dismiss();
    // A small delay ensures the keyboard is fully tucked away
    // before the native UI tries to launch the picker
    setTimeout(() => {
      setShow(true);
    }, 100);
  };

  interface Item {
    itemID: number;
    itemName: string;
    itemImage: string;
    itemValue: number;
    itemCount: number;
  }

  const calculateTotal = () => {
    let t = 0.0;
    const cData = [...cartData];
    cData.map((item: Item) => {
      t += item.itemValue * item.itemCount;
    });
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
            calculateTotal();
          },
        },
      ],
      { cancelable: true }, // Allows tapping outside the box to dismiss (Android)
    );
  };

  const sendOrder = () => {
    const fd = new FormData();
    fd.append("customerName", customerName);
    fd.append("customerPhone", customerPhone);
    fd.append("customerAddress", customerAddress);
    fd.append("customerEmail", customerEmail);
    fd.append("encodedData", JSON.stringify(cartData));
    fd.append("serveType", serveType);
    fd.append("serveTime", chosenDate.toString());

    fetch(ApiEndPoint + "order/submitOrder", {
      method: "POST",
      body: fd,
      mode: "cors",
      cache: "no-cache",
    })
      .then((response) => {
        if (response.status === 200) {
          return response.json();
        } else {
          Alert.alert("Backend Error..!");
        }
      })
      .then((data) => {
        alert(data.message);
        if (data.result) {
          dispatch(flushCart());
          navigation.dispatch(StackActions.push("index"));
        }
      })
      .catch((e: unknown) => {
        if (e instanceof Error) {
          console.error(e.message);
        } else {
          console.error("An unknown error occurred:", e);
        }
        Alert.alert("CORS Error");
      });
  };

  const dummy = () => {
    Alert.alert("Irrelevant Close Button!");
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
        closeCard={() => dummy()}
      >
        {Array.isArray(cartData) &&
          cartData.map((item: Item) => {
            return (
              <CartItem
                key={item.itemID}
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
        {cartData.length > 0 && !orderSubmission ? (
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
            <Text style={styles.inputLabel}>Your Name</Text>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(text) => setCustomerName(text)}
              placeholder="Your Name"
              placeholderTextColor="#7A7877"
            />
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
            <Text style={styles.inputLabel}>Address</Text>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(text) => setCustomerAddress(text)}
              placeholder="Address (if Delivery)"
              placeholderTextColor="#7A7877"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(text) => setCustomerEmail(text)}
              placeholder="Email"
              placeholderTextColor="#7A7877"
            />
          </View>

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
                onChange={() => onDateChange}
              />
            )}
          </View>

          <View style={styles.footer}>
            <Pressable
              style={styles.sendOrderButton}
              onPress={() => sendOrder()}
            >
              <Text style={styles.sendOrderButtonText}>Send Order</Text>
            </Pressable>

            <Pressable
              style={styles.editCardButton}
              onPress={() => setOrderSubmission(false)}
            >
              <Text style={styles.editCardButtonText}>Edit Cart</Text>
            </Pressable>
          </View>
        </View>
      ) : null}
    </ScrollView>
  );
}
