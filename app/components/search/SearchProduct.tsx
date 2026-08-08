import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { addToCart } from "@/app/redux/cartSlice";
import axios from "axios";
import { useEffect, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { useDispatch } from "react-redux";
import SearchResultGrid from "./SearchResultGrid";

const styles = StyleSheet.create({
  searchProductsComponent: {
    display: "flex",
    flexDirection: "column-reverse",
    marginTop: 25,
  },
  row: {
    flexDirection: "row",
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  inputStyle: {
    height: 50,
    fontSize: 20,
    padding: 5,
    borderWidth: 1,
    borderColor: "#466E2C",
    borderRadius: 5,
    color: "#466E2C",
    marginRight: 2,
  },
  searchTextContainer: {
    position: "fixed",
    top: 5,
    display: "flex",
    flexDirection: "row-reverse",
    marginRight: 20,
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

export default function SearchProduct() {
  const dispatch = useDispatch();
  const [typedText, setTypedText] = useState<string>("");
  const [results, setResults] = useState<Product[]>([]);
  const [clickedProductID, setClickedProductID] = useState<string>("");
  const [clickedProductName, setClickedProductName] = useState<string>("");
  const [clickedProductPrice, setClickedProductPrice] = useState<string>("");
  const [clickedProductImageURL, setClickedProducImageURL] =
    useState<string>("");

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
    dispatch(
      addToCart({
        itemID: parseInt(clickedProductID),
        itemName: clickedProductName,
        itemValue: parseFloat(clickedProductPrice),
        itemImage: clickedProductImageURL,
        itemCount: count,
      }),
    );
  };

  const searchProductByName = async (typed: string) => {
    if (typed !== "") {
      setTypedText(typed);
      try {
        await axios
          .get(ApiEndPoint + "product/searchProductByName?searchedKey=" + typed)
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
    }
  };

  const clearResults = () => {
    setTypedText("");
    setResults([]);
  };

  useEffect(() => {
    //Authenticate(); //runs twice; WHY ?
  }, []);

  return (
    <View style={styles.searchProductsComponent}>
      <View style={styles.searchTextContainer}>
        <TextInput
          style={styles.inputStyle}
          onChangeText={(text) => searchProductByName(text)}
          placeholder="Search Product Here..."
          placeholderTextColor="#466E2C"
          value={typedText}
        />
      </View>
      {results.length > 0 ? (
        <ScrollableCard
          cardTitle="Search Results"
          themeColor="#466E2C"
          cardTitleColor="#f3e308ff"
          headerTextFontSize={20}
          marginTop={20}
          closeCard={() => clearResults()}
        >
          {Array.isArray(results) &&
            results.map((product: Product) => {
              return (
                <SearchResultGrid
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
                  unitPrice={product.unitPrice}
                  description={product.description}
                />
              );
            })}
        </ScrollableCard>
      ) : null}
    </View>
  );
}
