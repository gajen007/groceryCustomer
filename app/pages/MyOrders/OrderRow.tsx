import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  orderRow: {
    display: "flex",
    flexDirection: "row",
    borderColor: "#466E2C",
    borderWidth: 1,
    marginTop: 2,
  },
  orderRowContainer: {
    display: "flex",
    flexDirection: "row",
    marginRight: 5,
    paddingTop: 20,
  },
  orderRowText: {
    paddingLeft: 5,
    fontSize: 20,
    color: "#466E2C",
  },
});

interface OrderRowProps {
  key: string;
  databaseId:number;
  orderedDate: string;
  totalValue: number;
  itemsCount: number;
}

export default function OrderRow({
  databaseId,
  orderedDate,
  totalValue,
  itemsCount,
}: OrderRowProps) {

  return (<Pressable 
    style={styles.orderRow}
    onPress={() => {
      router.push({pathname: "/pages/MyOrders/SingleOrder",params: { orderId: databaseId },});
    }}
    >
      <View style={styles.orderRowContainer}>
      <Text>Date:{orderedDate}</Text>
      <Text>Value:{totalValue}</Text>
      <Text>Items #:{itemsCount}</Text>
      </View>
    </Pressable>
  );
}
