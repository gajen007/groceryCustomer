import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  removeCartItemContainer: {
    display: "flex",
    flexDirection: "row-reverse",
    marginLeft: 20,
  },
  img: {
    width: 50,
    height: 50,
    borderRadius: 5,
    borderColor: "#466E2C",
    borderWidth: 1,
    margin: 5,
  },
  cartItemRow: {
    display: "flex",
    flexDirection: "row",
    borderColor: "#466E2C",
    borderWidth: 1,
    marginTop: 2,
  },
  cartItemRowContainer: {
    display: "flex",
    flexDirection: "row",
    marginRight: 5,
    paddingTop: 20,
  },
  cartItemRowText: {
    paddingLeft: 5,
    fontSize: 20,
    color: "#466E2C",
  },
  removeCartItemButton: {
    marginTop: 20,
    padding: 5,
  },
});

interface CartItemProps {
  passingCartItemID: () => void;
  itemID: number;
  itemImage: string;
  itemName: string;
  itemValue: number;
  itemCount: number;
}

export default function CartItem({
  itemImage,
  itemName,
  itemValue,
  itemCount,
  passingCartItemID,
}: CartItemProps) {
  const removeItemFromCart = () => {
    passingCartItemID();
  };

  return (
    <View style={styles.cartItemRow}>
      <Image
        source={{ uri: `${ImageBaseURL}${itemImage}` }}
        style={styles.img}
      />

      <View style={styles.cartItemRowContainer}>
        <Text style={styles.cartItemRowText}>{itemName}</Text>
        <Text style={styles.cartItemRowText}>${itemValue}</Text>
        <Text style={styles.cartItemRowText}>x</Text>
        <Text style={styles.cartItemRowText}>{itemCount}</Text>
        <Text style={styles.cartItemRowText}>=</Text>
        <Text style={styles.cartItemRowText}>
          {(itemValue * itemCount).toString()}
        </Text>
      </View>

      <View style={styles.removeCartItemContainer}>
        <Pressable
          style={styles.removeCartItemButton}
          onPress={() => removeItemFromCart()}
        >
          <FontAwesomeIcon
            icon={faTrash as IconProp}
            size={30}
            color="#F54927"
          />
        </Pressable>
      </View>
    </View>
  );
}
