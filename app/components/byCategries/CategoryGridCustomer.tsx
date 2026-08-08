import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { Image, Pressable, StyleSheet, Text } from "react-native";

// Standardize base size on a 375pt wide screen (iPhone X/11/12 mini)

const styles = StyleSheet.create({
  container: {
    width:150,
    borderColor: "#466E2C",
    borderWidth: 2,
    marginLeft:20,
    marginTop:15,
    padding:5,
    borderRadius: 5,
  },
  img: {
    width: 50,
    height: 50, // Remote images REQUIRE dimensions in RN
  },
  categoryNameStyle:{
    fontSize:20
  }
});

interface CategoryGridCustomerProps {
  categoryID: string;
  categoryName: string;
  imageURL: string;
  description: string;
  passingCategoryID: () => void;
}

export default function CategoryGridCustomer({
  categoryName,
  imageURL,
  description,
  passingCategoryID,
}: CategoryGridCustomerProps) {
  const categoryClicked = () => {
    passingCategoryID();
  };

  return (
    <Pressable onPress={() => categoryClicked()} style={styles.container}>
          <Text style={styles.categoryNameStyle}>{categoryName}</Text>
        <Image
          source={{ uri: `${ImageBaseURL}${imageURL}` }}
          style={styles.img}
        />
    </Pressable>
  );
}