import Card from "@/app/components/Card";
import { selectLoginStatus } from "@/app/redux/auth";
import { addToCart } from "@/app/redux/cartSlice";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { ImageBaseURL } from "../globals/ImageBaseURL";
import { rem } from "../globals/Styles";
import { getCurrentProduct, ProductModalClose } from "../redux/ProductSlice";

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    marginLeft:10,
    marginTop:10,
    marginBottom:10,
  },
  numericInputStyle: {
    flex:1,
    height: "auto",
    width: "auto",
    fontSize: 20,
    padding: 5,
    borderWidth: 1,
    borderColor: "#f3e308ff",
    borderRadius: 5,
    color: "#f3e308ff",
  },
    img: {
    width: 200,
    height: 200, // Remote images REQUIRE dimensions in RN
    borderWidth: rem(0.1),
    borderColor: "#466E2C",
    margin: 2,
  },
    buttonStyle: {
    backgroundColor: "#466E2C",
    borderWidth: 1,
    padding: 5,
    borderColor: "#466E2C",
    borderRadius: 5,
  },
  buttonTextStyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#f3e308ff",
  },
  unitPriceStyle:{
    fontWeight:'bold',
    fontSize:20,
    color:'#f3e308ff'
  }
});


export default function ProductModal() {
  const [chosenCount, setChosenCount] = useState<string>("1");
  const chosenProduct = useSelector(getCurrentProduct);
  const loginStatus = useSelector(selectLoginStatus);
  const dispatch = useDispatch();
  const toCart = () => {
    if(loginStatus){
    dispatch(addToCart({
        itemID: chosenProduct?.productID,
        itemName: chosenProduct?.productName,
        itemValue: chosenProduct?.productValue,
        itemImage: chosenProduct?.productImage,
        itemCount: parseInt(chosenCount),
      }));
      Alert.alert("Product Added to Cart!");
      dispatch(ProductModalClose());
    }
    else{
      Alert.alert('Please login!');
      router.push("/pages/Login");
    }
  };

  return (<View style={{marginTop:50}}>
          <Card
            cardTitle={chosenProduct?.productName}
            headerTextFontSize={30}
            themeColor="#466E2C"
            cardTitleColor="#f3e308ff"
            contentFlexStyle="column"
            closeCard={()=>dispatch(ProductModalClose())}
          >
            <View style={styles.row}>
            <Image
              source={{ uri: `${ImageBaseURL}${chosenProduct?.productImage}` }}
              style={styles.img}
            />
            </View>

            <View style={styles.row}>
              <Text style={styles.unitPriceStyle}>Unit Price ${chosenProduct?.productValue}</Text>
            </View>

            <View style={styles.row}>
              <TextInput
                inputMode="text"
                keyboardType="decimal-pad"
                style={styles.numericInputStyle}
                onChangeText={(text) => setChosenCount(text)}
                value={chosenCount}
              />
            </View>

            <View style={styles.row}>
              <Pressable onPress={toCart} style={styles.buttonStyle}>
                <Text style={styles.buttonTextStyle}>
                  Add to Cart {" "}
                  <FontAwesomeIcon
                    icon={faShoppingCart as IconProp}
                    size={25}
                    color="#f3e308ff"
                  />
                </Text>
              </Pressable>
            </View>
            
          </Card>
          </View>
  );
}
