import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { rem } from "@/app/globals/Styles";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useDispatch } from "react-redux";
import { add } from "../redux/ProductSlice";

interface ProductOfCategoryProps {
  productID: string;
  productName: string;
  description: string;
  categoryName: string;
  imageURL: string;
  price: string;
}

const styles = StyleSheet.create({
  productRow: {
    flexDirection: "row",
    borderColor: "#466E2C",
    borderWidth: rem(0.05),
    margin: 5,
    padding: 1,
    borderRadius: 5,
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
  img: {
    width: 50,
    height: 50, // Remote images REQUIRE dimensions in RN
    borderWidth: rem(0.1),
    borderColor: "#466E2C",
    margin: 2,
  },
  imageContainer: {
    
    flexDirection: "column",
  },
  productDataContainer: {
    
    flexDirection: "column",
    marginLeft: 10,
  },
  productNameText: {
    fontSize: 15,
    color: "#466E2C",
  },
  categoryNameText: {
    fontSize: 15,
    color: "#466E2C",
  },
  productValueContainer: {
    
    flexDirection: "column",
    marginLeft: 10,
  },
  productValueText: {
    fontSize: 15,
    color: "#466E2C",
    fontWeight: "bold",
  },
});

export default function ProductOfCategory({
  productID,
  productName,
  categoryName,
  imageURL,
  price,
}: ProductOfCategoryProps) {
    const dispatch = useDispatch();
  const productClicked = () => {
    dispatch(add({
      productID: parseInt(productID),
      productName: productName,
      productValue: parseFloat(price),
      productImage: imageURL,
    }));
  };
  return (
      <Pressable onPress={productClicked}>
        <View style={styles.productRow}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: `${ImageBaseURL}${imageURL}` }}
              style={styles.img}
            />
          </View>
          <View style={styles.productDataContainer}>
            <Text style={styles.productNameText}>{productName}</Text>
            <Text style={styles.categoryNameText}>({categoryName})</Text>
          </View>
          <View style={styles.productValueContainer}>
            <Text style={styles.productValueText}>$ {price}</Text>
          </View>
        </View>
      </Pressable>
  );
}
