import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  orderRowContainer: {
    flexDirection:'row',
    marginLeft:5,
    marginRight:5,
    marginTop: 15,
    marginBottom: 15,
    borderWidth:2,
    borderColor:'#466E2C'
  },
  cellText:{
    fontSize:15,
    fontWeight:'bold',
  },
  orderedDateStyle:{
    marginLeft:10,
    flex:1,
    flexDirection:'row',
  },
  totalValueStyle:{
    marginLeft:1,
    flex:1,
    flexDirection:'row',
  },
  itemsCountStyle:{
    marginLeft:1,
    flex:1,
    flexDirection:'row',
  },
  arrivedAtStyle:{
    marginLeft:15,
    flex:1,
    flexDirection:'row',
  },
  statusStyle:{
    marginLeft:10,
    flex:1,
    flexDirection:'row',
  },
});

interface OrderRowProps {
  orderID: string;
  orderedDate: string;
  totalValue: string;
  itemsCount: string;
  arrivedAt: string;
  status: string;
}

export default function OrderRow({
  orderID,
  orderedDate,
  totalValue,
  itemsCount,
  arrivedAt,
  status
}: OrderRowProps) {

  return (<Pressable 
    style={styles.orderRowContainer}
    onPress={() => {
      router.push({pathname: "/pages/MyOrders/SingleOrder",params: { orderID: orderID },});
    }}
    >
      <View style={styles.orderedDateStyle}><Text style={styles.cellText}>{orderedDate}</Text></View>
      <View style={styles.totalValueStyle}><Text style={styles.cellText}>{totalValue}</Text></View>
      <View style={styles.itemsCountStyle}><Text style={styles.cellText}>{itemsCount}</Text></View>
      <View style={styles.arrivedAtStyle}><Text style={styles.cellText}>{arrivedAt}</Text></View>
      <View style={styles.statusStyle}><Text style={styles.cellText}>{status}</Text></View>
    </Pressable>
  );
}
