import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

// Standardize base size on a 375pt wide screen (iPhone X/11/12 mini)

const styles = StyleSheet.create({
  container: {
    borderColor: "#466E2C",
    borderWidth: 2,
    margin: "2.5%",
    padding: "0.5%",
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
  },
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
      <View style={styles.column}>
        <View style={styles.row}>
          <Text>{categoryName}</Text>
        </View>
        <Image
          source={{ uri: `${ImageBaseURL}${imageURL}` }}
          style={styles.img}
        />
      </View>
    </Pressable>
  );
}
