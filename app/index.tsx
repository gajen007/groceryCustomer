import ProductsByCategries from "@/components/byCategries/ProductsByCategries";
import SearchProduct from "@/components/search/SearchProduct";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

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
