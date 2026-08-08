import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { rem } from "@/app/globals/Styles";
import axios from "axios";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import ProductOfCategory from "../ProductOfCategory";
import ScrollableCard from "../ScrollableCard";
import CategoryGridCustomer from "./CategoryGridCustomer";

const GAP = 10;

const styles = StyleSheet.create({
  outer: {
    position: "relative",
    top: 10,
    display: "flex",
    flexDirection: "column",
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
  scrollContent: {
    padding: GAP,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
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

export default function ProductsByCategries() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [productsOfClickedCategory, setProductsOfClickedCategory] = useState<Product[]>([]);
  const [clickedCategoryID, setClickedCategoryID] = useState<string>("");

  const getAllCategories = async () => {
    try {
      await axios.get(ApiEndPoint + "getAllCategories").then((res) => {
        setCategories(res.data);
      });
    } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error('Status:', e.response?.status);
      console.error('Raw body:', e.response?.data);  // ← This will show the HTML
      console.error('Request URL:', e.config?.url);  // ← Confirm the actual URL hit
    } else if(e instanceof Error) {
        console.error(e.message);
    } else {
        console.error("An unknown error occurred:", e);
      }
    }
  };

  const getCategoryName = (categoryID: string) => {
    const filtered = categories.filter(
      (category) => category["categoryID"] === categoryID,
    );
    return filtered[0]["categoryName"];
  };

  const getProductsOfCategoryIdWhenCategoryClicked = async (
    categoryID: string,
  ) => {
    setClickedCategoryID(categoryID);
    try {
      await axios
        .get(
          ApiEndPoint +
            "getProductsOfCategory?categoryID=" +
            categoryID,
        )
        .then((res) => {
          setProductsOfClickedCategory(res.data);
        });
    } catch (e: unknown) {
      if (e instanceof Error) {
        console.error(e.message);
      } else {
        console.error("An unknown error occurred:", e);
      }
    }
  };

  const cancelProductsSelection = () => {
    setClickedCategoryID("");
    setProductsOfClickedCategory([]);
  };

  useEffect(() => {
    //Authenticate(); //runs twice; WHY ?
    getAllCategories();
  }, []);

  return (
    <View style={styles.outer}>
      {clickedCategoryID !== "" ? (
        <ScrollableCard
          cardTitle={`${getCategoryName(clickedCategoryID)}`}
          themeColor="#466E2C"
          cardTitleColor="#f3e308ff"
          headerTextFontSize={20}
          marginTop={1}
          closeCard={() => cancelProductsSelection()}
        >
          {Array.isArray(productsOfClickedCategory) &&
            productsOfClickedCategory.map((product: Product) => {
              return (
                <ProductOfCategory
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
      ) : 
          <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.grid}>
        {Array.isArray(categories) &&
          categories.map((category: Category) => {
            return (
              <CategoryGridCustomer
                key={category.categoryID}
                passingCategoryID={() => getProductsOfCategoryIdWhenCategoryClicked(category.categoryID)}
                categoryID={category.categoryID}
                categoryName={category.categoryName}
                imageURL={category.imageURL}
                description={category.description}
              />
            );
          })}
      </View>
    </ScrollView>
      }
    </View>
  );
}