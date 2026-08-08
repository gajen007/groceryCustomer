import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { rem } from "@/app/globals/Styles";
import { addToCart } from "@/app/redux/cartSlice";
import axios from "axios";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import { useDispatch } from "react-redux";
import SearchResultGrid from "../../components/search/SearchResultGrid";
import ScrollableCard from "../ScrollableCard";
import CategoryGridCustomer from "./CategoryGridCustomer";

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
  const [productsOfClickedCategory, setProductsOfClickedCategory] = useState<
    Product[]
  >([]);
  const [clickedCategoryID, setClickedCategoryID] = useState<string>("");
  const [clickedProductID, setClickedProductID] = useState<string>("");
  const [clickedProductName, setClickedProductName] = useState<string>("");
  const [clickedProductPrice, setClickedProductPrice] = useState<string>("");
  const [clickedProductImageURL, setClickedProducImageURL] =
    useState<string>("");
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

  const getAllCategories = async () => {
    try {
      await axios.get(ApiEndPoint + "product/getAllCategories").then((res) => {
        setCategories(res.data);
      });
    } catch (e: unknown) {
      if (e instanceof Error) {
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
            "product/getProductsOfCategory?categoryID=" +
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
      <View style={styles.categoryGridsContainer}>
        {Array.isArray(categories) &&
          categories.map((category: Category) => {
            return (
              <CategoryGridCustomer
                key={category.categoryID}
                passingCategoryID={() =>
                  getProductsOfCategoryIdWhenCategoryClicked(
                    category.categoryID,
                  )
                }
                categoryID={category.categoryID}
                categoryName={category.categoryName}
                imageURL={category.imageURL}
                description={category.description}
              />
            );
          })}
      </View>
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
