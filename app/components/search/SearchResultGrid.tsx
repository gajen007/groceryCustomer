import Card from "@/app/components/Card";
import { ImageBaseURL } from "@/app/globals/ImageBaseURL";
import { rem } from "@/app/globals/Styles";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface SearchResultGridProps {
  passingID: () => void;
  passingCount: (count: number) => void;
  productID: string;
  productName: string;
  description: string;
  categoryName: string;
  imageURL: string;
  unitPrice: string;
}

const styles = StyleSheet.create({
  productRow: {
    display: "flex",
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
  numericInputStyle: {
    height: 50,
    width: 50,
    fontSize: 20,
    padding: 5,
    marginLeft: 10,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#466E2C",
    borderRadius: 5,
    color: "#466E2C",
  },
  buttonStyle: {
    backgroundColor: "#466E2C",
    borderWidth: 1,
    padding: 5,
    margin: 5,
    borderColor: "#466E2C",
    borderRadius: 5,
  },
  buttonTextStyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#f3e308ff",
  },
  imageContainer: {
    display: "flex",
    flexDirection: "column",
  },
  productDataContainer: {
    display: "flex",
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
    display: "flex",
    flexDirection: "column",
    marginLeft: 10,
  },
  productValueText: {
    fontSize: 15,
    color: "#466E2C",
    fontWeight: "bold",
  },
});

export default function SearchResultGrid({
  productID,
  productName,
  description,
  categoryName,
  imageURL,
  unitPrice,
  passingID,
  passingCount,
}: SearchResultGridProps) {
  const [appear, setAppear] = useState(false);
  const [chosenCount, setChosenCount] = useState<string>("0");
  const productClicked = () => {
    passingID();
    setAppear(true);
  };

  const choose = () => {
    passingCount(parseInt(chosenCount));
    setAppear(false);
  };

  return (
    <View style={{ flex: 1 }}>
      <Pressable onPress={() => productClicked()}>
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
            <Text style={styles.productValueText}>$ {unitPrice}</Text>
          </View>
        </View>
      </Pressable>

      {appear && (
        <View>
          <Card
            cardTitle={productName}
            headerTextFontSize={15}
            themeColor="#466E2C"
            cardTitleColor="#f3e308ff"
            contentFlexStyle="row"
            closeCard={() => setAppear(false)}
          >
            <Image
              source={{ uri: `${ImageBaseURL}${imageURL}` }}
              style={styles.img}
            />

            <View style={styles.row}>
              <TextInput
                inputMode="text"
                keyboardType="decimal-pad"
                style={styles.numericInputStyle}
                onChangeText={(text) => setChosenCount(text)}
                value={chosenCount}
              />
            </View>

            <View style={styles.row}>
              <Pressable onPress={() => choose()} style={styles.buttonStyle}>
                <Text style={styles.buttonTextStyle}>
                  Add to{" "}
                  <FontAwesomeIcon
                    icon={faShoppingCart as IconProp}
                    size={20}
                    color="#f3e308ff"
                  />
                </Text>
              </Pressable>
            </View>
          </Card>
        </View>
      )}
    </View>
  );
}
