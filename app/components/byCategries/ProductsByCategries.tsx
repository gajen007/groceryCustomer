import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { rem } from "@/app/globals/Styles";
import { selectCartCount, setCartCount } from "@/app/redux/auth";
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import SearchResultGrid from "../../components/search/SearchResultGrid";
import ScrollableCard from "../ScrollableCard";
import SlideShow from "./SlideShow";

const styles = StyleSheet.create({
  outer: {
    position: "relative",
    top: 10,
    display: "flex",
    flexDirection: "column",
  },
  column: {
    flexDirection: "column",
  },
  columnReverse: {
    flexDirection: "column-reverse",
  },
  row: {
    flexDirection: "row",
  },
  rowReverse: {
    flexDirection: "row-reverse",
  },
  exitButtonWithText: {
    height: rem(1.5),
    width: rem(3),
    backgroundColor: "#f40808ff",
    padding: 1,
    borderRadius: 10,
    marginBottom: 1,
    marginLeft: 2,
    alignItems: "center",
  },
  exitText: {
    color: "#ffffff",
  },
  categoryGridsContainer: {
    display: "flex",
    flexDirection: "row",
    flexWrap: "wrap",
  },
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

export default function ProductsByCategries() {
  const [categories,setCategories] = useState([]);
  const [productsOfClickedCategory,setProductsOfClickedCategory] = useState([]);
  const [clickedCategoryName,setClickedCategoryName] = useState<string>("");
  const [clickedProductDatabaseId,setClickedProductDatabaseId] = useState<number>(0);
  const cartCount = useSelector(selectCartCount);
  const dispatch = useDispatch();

  const getProductIdWhenClicked = (databaseId:number)=>{
        setClickedProductDatabaseId(databaseId);
  };

const getDataFromClickedProduct = async (count:number) => {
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
        dispatch(setCartCount(cartCount+1));
      }

  } catch (error) {
    console.error("Cart Sync Failed:", error);
  }
};

  const getAllCategories = async ()=>{

const query = `
    query GetCategories {
      productCategories {
        nodes {
          id
          databaseId
          name
          description
          image{
            sourceUrl
          }
        }
      }
    }
  `;

  const response = await fetch(ApiEndPoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // If you are using JWT auth, you would add the token here:
      // 'Authorization': `Bearer ${yourToken}` 
    },
    body: JSON.stringify({
      query: query
    })    
  });

  const result = await response.json();
    setCategories(result.data.productCategories.nodes);
  };

const getProductsOfCategoryIdWhenCategoryClicked = async (categoryName: string) => {
  setClickedCategoryName(categoryName);

  const query = `
    query GetProducts($category: String) {
      products(where: { category: $category }) {
        nodes {
          id
          databaseId
          name
          description
          image {
            sourceUrl
          }
          ... on Product {
            productCategories{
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
        category: categoryName
      },
    }),
    
  });

  const result = await response.json();

  if (result.data && result.data.products) {
    setProductsOfClickedCategory(result.data.products.nodes);
  }
  else{
    console.log(result);
  }
};

  const cancelProductsSelection = () => {
    setClickedCategoryName("");
    setProductsOfClickedCategory([]);
  };

  useEffect(() => {
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
  }, []);

  return (
    <View style={styles.outer}>
<SlideShow
  categories={categories}
  onCategoryPress={getProductsOfCategoryIdWhenCategoryClicked}
/>
    {
      clickedCategoryName!==""?
        <ScrollableCard
          cardTitle={clickedCategoryName}
          themeColor="#466E2C"
          cardTitleColor="#f3e308ff"
          headerTextFontSize={20}
          marginTop={1}
          closeCard={() => cancelProductsSelection()}
        >
          {Array.isArray(productsOfClickedCategory) &&
            productsOfClickedCategory.map((product: Product) => {
              return (
                <SearchResultGrid
                passingID={()=>getProductIdWhenClicked(product.databaseId)}
                passingCount={getDataFromClickedProduct}
                key={product.databaseId}
                productID={product.id}
                databaseId={product.databaseId}
                productName={product.name}
                categoryName={product.productCategories.nodes[0].name}
                imageURL={product.image?.sourceUrl}
                price={product.price}
                description={product.description}
                />
              );
            })}
        </ScrollableCard>
      :null
    }
    </View>
  );
}
