import ProductsByCategries from "@/app/components/byCategries/ProductsByCategries";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import SearchProduct from "../app/components/search/SearchProduct";

const styles = StyleSheet.create({
  indexViewStyle: {
    marginTop: 70,
  },
});

export default function Index() {
  const [isSearching, setIsSearching] = useState<boolean>(false);
  return (
    <View style={styles.indexViewStyle}>
      <SearchProduct onSearchChange={setIsSearching} />
      {!isSearching && <ProductsByCategries />}
    </View>
  );
}
