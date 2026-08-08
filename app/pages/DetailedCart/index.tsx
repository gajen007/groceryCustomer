import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { convertPrice } from '@/app/globals/convertPrice';
import { resetCart, selectCartCount, selectUserEmail, selectUserName, setCartCount } from "@/app/redux/auth";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import * as SecureStore from 'expo-secure-store';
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
});

    interface cartRow{
        key: string;
        product: {
            node:{
                databaseId: number;
                description: string;
                id: string;
                image: {sourceUrl: string};
                name: string;
            }
        };
        quantity:number;
        total:string;
    }

export default function DetailedCart() {
  const dispatch = useDispatch();
  const loggedInUserEmail = useSelector(selectUserEmail);
  const loggedInUserName = useSelector(selectUserName);
  const [cartItems,setCartItems] = useState<[]>([]);
  const [totalValue, setTotalValue] = useState<number>(0.0);
  const [orderSubmission, setOrderSubmission] = useState(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [serveType] = useState<string>("pickUp");
  const [chosenDate, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const cartCount = useSelector(selectCartCount);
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

  const proceedThisItemRemoval = (itemID: string) => {
Alert.alert("Remove this item from Cart ?","This cannot be undone.",
  [
    {
      text: "Cancel",
      style: "cancel",// styled as cancel on iOS
    },
    {
      text: "Remove",
      style: "destructive",// red on iOS
      onPress: async() => {
            const REMOVE_FROM_CART = `
      mutation RemoveFromCart($input: RemoveItemsFromCartInput!) {
        removeItemsFromCart(input: $input) {
          cart {
            total
            subtotal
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
                    image {
                      sourceUrl
                    }
                  }
                }
              }
            }
          }
        }
      }
    `;

    try {
      const session = await SecureStore.getItemAsync('woo-session');
      const response = await fetch(ApiEndPoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
        },
        body: JSON.stringify({
          query: REMOVE_FROM_CART,
          variables: {
            input: {
              keys: [itemID], // This mutation expects an array of strings
            },
          },
        }),
      });
      const result = await response.json();
      if (result.data?.removeItemsFromCart) {
        const updatedCart = result.data.removeItemsFromCart.cart;
        setCartItems(updatedCart.contents.nodes);
        setTotalValue(updatedCart.total);
        dispatch(setCartCount(cartCount-1));
      }
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
      },
    },
  ]
);
  };

  const sendOrder = async() => {
    if (customerName!==""&&customerPhone!==""&&customerAddress!=="") {
      setClickable(false);
             const sessionToken = await SecureStore.getItemAsync('woo-session');
        // Map your local cartData to the format WooGraphQL expects (LineItemInput)
        const CHECKOUT_MUTATION = `
        mutation Checkout($input: CheckoutInput!) {
          checkout(input: $input) {
            order {
              databaseId
              total
              status
            }
            result
          }
        }
    `;
        const mutationVariables = {
input: {
    billing: {
      firstName: customerName || "Guest",
      lastName: "by "+loggedInUserName, // Some versions require a last name string
      address1: customerAddress,
      city: "Toronto",      // Check if these are required in your WC settings
      country: "CA",         // Use 2-letter ISO code
      email: loggedInUserEmail,
      phone: customerPhone,
    },
    // 2. Shipping (Even if it's the same as billing, some schemas want it)
    shipping: {
      firstName: customerName || "Guest",
      address1: customerAddress,
      city: "Toronto",
      country: "CA",
    },
    paymentMethod: "cod", // Ensure this slug matches your WC settings exactly
    isPaid: false,
    customerNote: `Type: ${serveType}, Time: ${chosenDate}`
  }
        };
    try {
        const response = await fetch(ApiEndPoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(sessionToken ? { 'woocommerce-session': `Session ${sessionToken}` } : {}),
            },
            body: JSON.stringify({
                query: CHECKOUT_MUTATION,
                variables: mutationVariables
            }),
        });

        const { data, errors } = await response.json();

        if (errors) {
            console.error(errors);
            console.log("Checkout Error: " + errors[0].message);
            return;
        }
        alert("Order placed! ID: " + data.checkout.order.databaseId);
        await SecureStore.deleteItemAsync('woo-session');
        emptyCart();
        router.push('/');

    } catch (error) {
        console.error("Network Error:", error);
        alert("System Error. Please try again.");
    }
    }
    else{
      Alert.alert("One (or more) Field(s) is/are Empty!");
    }
  };

const emptyCart = async () => {
  const mutation = `
    mutation EmptyCart {
      emptyCart(input: {}) {
        deletedCart {
          contents {
            nodes {
              key
            }
          }
        }
      }
    }
  `;

  const session = await SecureStore.getItemAsync('woo-session');

  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(session ? { 'woocommerce-session': `Session ${session}` } : {}),
    },
    body: JSON.stringify({ query: mutation }),
  });

  const newSession = response.headers.get('woocommerce-session');
  if (newSession) {
    await SecureStore.setItemAsync('woo-session', newSession);
  }

  const result = await response.json();

  if (result.data?.emptyCart) {
    dispatch(resetCart());
  }
};

    const getCartDataFromWooCommerce = async ()=>{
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

  const newSession = response.headers.get('woocommerce-session');
  if (newSession) {
        await SecureStore.setItemAsync('woo-session', newSession);
  }
    const result = await response.json();
        setCartItems(result.data.cart.contents.nodes);
        setTotalValue(result.data.cart.total);
    };

  useEffect(() => {
    getCartDataFromWooCommerce();
  }, []);

  return (
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
      <ScrollableCard
        cardTitle="Items in Cart"
        themeColor="#466E2C"
        cardTitleColor="#f3e308ff"
        headerTextFontSize={20}
        marginTop={90}
        closeCard={() => {Alert.alert("Click Home Icon")}}
      >
        {Array.isArray(cartItems) && cartItems.map((item: cartRow) => {
            return <CartItem 
                    key={item.key}
                    passingCartItemID={()=>proceedThisItemRemoval(item.key)}
                    itemImage={item.product.node.image.sourceUrl}
                    itemName={item.product.node.name}
                    itemValue={convertPrice(item.total)/item.quantity}
                    itemCount={item.quantity}
                    />
          })}
      </ScrollableCard>
      
      <View style={styles.totalValueContainer}>
        <Text style={styles.totalValueStyle}>Total Value: {totalValue}</Text>
      </View>

      <View>
        {cartItems.length > 0 && !orderSubmission ? (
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
              style={clickable?styles.sendOrderButton:styles.loadingButton}
              onPress={() => sendOrder()}
              disabled={!clickable}
            ><Text style={clickable?styles.sendOrderButtonText:styles.loadingButtonText}>
            {
              clickable?"Send Order":"Loading..."
            }
          </Text>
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