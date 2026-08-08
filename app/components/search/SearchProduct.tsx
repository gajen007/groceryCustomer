import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import * as SecureStore from 'expo-secure-store';
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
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
  }
});

interface Product {
  id:string;
  databaseId:number;
  name:string;
  price:string;
  image:{
    sourceUrl:string;
  };
  productCategories: {
    nodes: [
      {
        name: string;
      }
    ]
  };
  description:string;
}

export default function SearchProduct() {
  const [typedText, setTypedText] = useState<string>("");
  const [results, setResults] = useState<Product[]>([]);
  const [clickedProductDatabaseId,setClickedProductDatabaseId] = useState<number>(0);
  

  const getProductIdWhenClicked = (databaseId:number)=>{
    setClickedProductDatabaseId(databaseId);
  };

const getDataFromClickedProduct = async (count:number)=>{
const ADD_TO_CART = `
  mutation AddToCart($input: AddToCartInput!) {
    addToCart(input: $input) {
      cartItem {
        key
        product {
          node {
            name
          }
        }
        quantity
      }
    }
  }
`;
  try {
    const variables = {
        input: {
          productId: clickedProductDatabaseId,
          quantity: count,
        }
      };
    const wooSession = await SecureStore.getItemAsync('woo-session');

      const response = await fetch(ApiEndPoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(wooSession
          ? { 'woocommerce-session': `Session ${wooSession}` }
          : {}),
        },
        body: JSON.stringify({
          query: ADD_TO_CART,
          variables: variables,
        }),
      });
      const session = response.headers.get('woocommerce-session');
      if (session) {
        await SecureStore.setItemAsync('woo-session', session);
      }

  } catch (error) {
    console.error("Cart Sync Failed:", error);
  }
    };

const searchProductByName = async (searchedKey:string)=>{
        if (searchedKey!=="") {
            setTypedText(searchedKey)
const query = `
    query GetProductSuggestions($search: String) {
      products(where: { search: $search }) {
        nodes {
          id
          databaseId
          name
          description
          image {
            sourceUrl
          }
          ... on Product {
            productCategories {
              nodes {
                id
                name
              }
            }
          }
          ... on VariableProduct {
            price
          }
          ... on SimpleProduct {
            price
          }
        }
      }
    }
  `;

  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: query,
      variables: {
        search: searchedKey // Passing the search keyword here
      },
    })
  });

  const result = await response.json();

  if (result.data && result.data.products) {
    setResults(result.data.products.nodes);
  } else {
    console.error("Search Error:", result.errors || result);
    return [];
  }
        }
        else{
            setTypedText("");
            setResults([]);
        }
    };

  const clearResults = () => {
    setTypedText("");
    setResults([]);
  };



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
              return (<SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.databaseId)}
                passingCount={getDataFromClickedProduct}
                key={product.databaseId}
                productID={product.id}
                databaseId={product.databaseId}
                productName={product.name}
                categoryName={product.productCategories.nodes[0].name}
                imageURL={product.image.sourceUrl}
                price={product.price}
                description={product.description}
              />
              );
            })}
        </ScrollableCard>
      ) : null}
    </View>
  );
}
