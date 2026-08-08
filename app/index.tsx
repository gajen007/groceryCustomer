import ProductsByCategries from "@/app/components/byCategries/ProductsByCategries";
import { StyleSheet, View } from "react-native";
import SearchProduct from "../app/components/search/SearchProduct";

const styles = StyleSheet.create({
  indexViewStyle: {
    marginTop: 70,
  },
});

export default function Index() {
  return (
    <View style={styles.indexViewStyle}>
      <SearchProduct />
      <ProductsByCategries />
    </View>
  );
}
