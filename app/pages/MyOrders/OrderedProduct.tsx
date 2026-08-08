import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { Image, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  img: {
    width: 50,
    height: 50,
    borderRadius: 5,
    borderColor: "#466E2C",
    borderWidth: 1,
    margin: 5,
  },
  orderedProductRow: {
    
    flexDirection: "row",
    borderColor: "#466E2C",
    borderWidth: 1,
    marginTop: 2,
  },
  orderedProductRowContainer: {
    
    flexDirection: "row",
    marginRight: 5,
    paddingTop: 20,
  },
  orderedProductRowText: {
    paddingLeft: 5,
    fontSize: 20,
    color: "#466E2C",
  },
});

interface OrderedProductProps {
  key:string;
productID:string;
productName:string;
unitPrice:string;
quantity:string;
imageURL:string;
}

export default function OrderedProduct({
  productID,
  productName,
  unitPrice,
  quantity,
  imageURL,
}: OrderedProductProps) {

  return (
    <View style={styles.orderedProductRow}>
      <Image
        source={{ uri: `${ImageBaseURL}${imageURL}` }}
        style={styles.img}
      />

      <View style={styles.orderedProductRowContainer}>
        <Text style={styles.orderedProductRowText}>{productName}</Text>
        <Text style={styles.orderedProductRowText}>${unitPrice}</Text>
        <Text style={styles.orderedProductRowText}>x</Text>
        <Text style={styles.orderedProductRowText}>{quantity}</Text>
        <Text style={styles.orderedProductRowText}>=</Text>
        <Text style={styles.orderedProductRowText}>
          {(parseFloat(unitPrice) * parseInt(quantity)).toString()}
        </Text>
      </View>
    </View>
  );
}
