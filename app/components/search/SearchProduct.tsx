import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { selectLoginStatus } from "@/app/redux/auth";
import { addToCart } from "@/app/redux/cartSlice";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import axios from "axios";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, StyleSheet, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import SearchResultGrid from "./SearchResultGrid";

const styles = StyleSheet.create({
  searchProductsComponent: {
    marginTop: 25,
  },
  row: {
    flexDirection: "row",
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  searchTextContainer: {
    position: 'fixed',
    justifyContent: 'center',
    top: 5,
    marginRight: 20,
  },
  icon: {
    position: 'absolute',
    left: 40,
    zIndex: 1,
  },
  input: {
    paddingLeft: 35, // make room for the icon
    borderWidth: 3,
    borderColor: "#466E2C",
    color: "#466E2C",
    borderRadius: 50,
    padding: 15,
    height: 75,
    fontSize: 30,
    marginLeft: 20,
    marginRight: 2,
  },
});

interface Product {
  productID: string;
  productName: string;
  unitPrice: string;
  imageURL: string;
  categoryName: string;
  description: string;
}

interface SearchProductProps {
  onSearchChange: (isSearching: boolean) => void;
}

export default function SearchProduct({ onSearchChange }: SearchProductProps) {
  const loginStatus = useSelector(selectLoginStatus);
  const dispatch = useDispatch();
  const [typedText, setTypedText] = useState<string>("");
  const [results, setResults] = useState<Product[]>([]);
  const [clickedProductID, setClickedProductID] = useState<string>("");
  const [clickedProductName, setClickedProductName] = useState<string>("");
  const [clickedProductPrice, setClickedProductPrice] = useState<string>("");
  const [clickedProductImageURL, setClickedProducImageURL] = useState<string>("");

  const getProductIdWhenClicked = (
    productID: string,
    productName: string,
    productPrice: string,
    imageURL: string,
  ) => {
    setClickedProductID(productID);
    setClickedProductName(productName);
    setClickedProductPrice(productPrice);
    setClickedProducImageURL(imageURL);
  };

  const getDataFromClickedProduct = (count: number) => {
    if(loginStatus){
    dispatch(
      addToCart({
        itemID: parseInt(clickedProductID),
        itemName: clickedProductName,
        itemValue: parseFloat(clickedProductPrice),
        itemImage: clickedProductImageURL,
        itemCount: count,
      }),
    );
    }
    else{
      Alert.alert('Please login!');
      router.push("/pages/Login");
    }
  };

  const searchProductByName = async (typed: string) => {
    if (typed !== "") {
      onSearchChange(true);
      setTypedText(typed);
      try {
        await axios
          .get(ApiEndPoint + "searchProductByName?searchedKey=" + typed)
          .then((res) => {
            setResults(res.data);
          });
      } catch (e: unknown) {
        if (e instanceof Error) {
          console.error(e.message);
        } else {
          console.error("An unknown error occurred:", e);
        }
      }
    } else {
      setTypedText("");
      setResults([]);
      onSearchChange(false);
    }
  };

  const clearResults = () => {
    setTypedText("");
    setResults([]);
    router.push("/");
  };

  return (
    <View style={styles.searchProductsComponent}>
    <View style={styles.searchTextContainer}>
      {typedText === '' && (
        <FontAwesomeIcon
          icon={faSearch as IconProp}
          style={styles.icon}
          color="#466E2C"
          size={30}
        />
      )}
      <TextInput
        style={styles.input}
        value={typedText}
        onChangeText={(text) => searchProductByName(text)}
        placeholder=""  // leave blank since icon serves as placeholder
        placeholderTextColor="#466E2C"
      />
    </View>
    <View>
      {results.length > 0 && typedText!=="" ?
        <ScrollableCard
          cardTitle="Search Results"
          themeColor="#466E2C"
          cardTitleColor="#f3e308ff"
          headerTextFontSize={20}
          marginTop={20}
          closeCard={clearResults}
        >
          {Array.isArray(results) &&
            results.map((product: Product) => {
              return (<SearchResultGrid
                passingID={() =>
                    getProductIdWhenClicked(
                      product.productID,
                      product.productName,
                      product.unitPrice,
                      product.imageURL,
                    )
                  }
                passingCount={getDataFromClickedProduct}
                key={product.productID}
                productID={product.productID}
                productName={product.productName}
                categoryName={product.categoryName}
                imageURL={product.imageURL}
                price={product.unitPrice}
                description={product.description}
              />
              );
            })}
        </ScrollableCard>
       : null}
    </View>
    </View>
  );
}