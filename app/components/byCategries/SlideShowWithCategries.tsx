import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { rem } from "@/app/globals/Styles";
import { selectLoginStatus } from "@/app/redux/auth";
import { addToCart } from "@/app/redux/cartSlice";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import ScrollableCard from "../ScrollableCard";
import SearchResultGrid from "../search/SearchResultGrid";
import SlideShow from "./SlideShow";

const styles = StyleSheet.create({
  outer: {
    position: "relative",
    top: 10,
    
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
    
    flexDirection: "row",
    flexWrap: "wrap",
  },
});

interface Category {
  categoryID: string;
  categoryName: string;
  imageURL: string;
  description: string;
}

interface Product {
  productID: string;
  productName: string;
  unitPrice: string;
  imageURL: string;
  categoryName: string;
  description: string;
}

export default function SlideShowWithCategries() {
  const loginStatus = useSelector(selectLoginStatus);
  const [categories, setCategories] = useState<Category[]>([]);
  const [productsOfClickedCategory, setProductsOfClickedCategory] = useState<Product[]>([]);
  const [clickedCategoryID, setClickedCategoryID] = useState<string>("");
  const [clickedProductID, setClickedProductID] = useState<string>("");
  const [clickedProductName, setClickedProductName] = useState<string>("");
  const [clickedProductPrice, setClickedProductPrice] = useState<string>("");
  const [clickedProductImageURL, setClickedProducImageURL] = useState<string>("");
  
  const dispatch = useDispatch();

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
    dispatch(addToCart({
        itemID: parseInt(clickedProductID),
        itemName: clickedProductName,
        itemValue: parseFloat(clickedProductPrice),
        itemImage: clickedProductImageURL,
        itemCount: count,
      }));
    }
    else{
      Alert.alert('Please login!');
      router.push("/pages/Login");
    }
  };

const getAllCategories = async () => {
  try {
    const res = await axios.get(`${ApiEndPoint}getAllCategories`, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    setCategories(await res.data);
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error('Status:', e.response?.status);
      console.error('Raw body:', e.response?.data);  // ← This will show the HTML
      console.error('Request URL:', e.config?.url);  // ← Confirm the actual URL hit
    } else if (e instanceof Error) {
      console.error(e.message);
    } else {
      console.error('An unknown error occurred:', e);
    }
  }
};

const getCategoryName = (categoryID: string): string => {
  const category = categories.find(
    (cat: Category) => cat.categoryID === categoryID
  );
  return category?.categoryName ?? "Unknown";
};

  const getProductsOfCategoryIdWhenCategoryClicked = async (
    categoryID: string,
  ) => {
    setClickedCategoryID(categoryID);
    try {
      const res = await axios
        .get(
          ApiEndPoint +
            "getProductsOfCategory?categoryID=" +
            categoryID, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    setProductsOfClickedCategory(res.data);
    } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error('Status:', e.response?.status);
      console.error('Raw body:', e.response?.data);  // ← This will show the HTML
      console.error('Request URL:', e.config?.url);  // ← Confirm the actual URL hit
    } else if (e instanceof Error) {
      console.error(e.message);
    } else {
      console.error('An unknown error occurred:', e);
    }
  }
  };

  const cancelProductsSelection = () => {
    setClickedCategoryID("");
    setProductsOfClickedCategory([]);
  };

  useEffect(() => {
    getAllCategories();
  }, []);

  return (
    <View style={styles.outer}>
<SlideShow
  categories={categories}
  onCategoryPress={getProductsOfCategoryIdWhenCategoryClicked}
/>
    {
      clickedCategoryID!==""?
        <ScrollableCard
          cardTitle={`${getCategoryName(clickedCategoryID)}`}
          themeColor="#466E2C"
          cardTitleColor="#f3e308ff"
          headerTextFontSize={20}
          marginTop={1}
          closeCard={cancelProductsSelection}
        >
          {Array.isArray(productsOfClickedCategory) &&
            productsOfClickedCategory.map((product: Product) => {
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
                price={product.unitPrice}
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