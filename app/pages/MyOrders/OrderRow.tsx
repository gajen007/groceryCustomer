import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faCar, faCheck, faClock, faHouse, faPersonRunning, faSadCry, faSmile, faStar, faThumbsUp, faTimes } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const styles = StyleSheet.create({
  orderRowContainer: {
    flexDirection:'row',
    marginLeft:5,
    marginRight:5,
    marginTop: 15,
    padding:5,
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
    flex:1,
    flexDirection:'row',
  },
  statusStyle:{
    marginLeft:10,
    flexDirection:'row-reverse',
  },
});

interface OrderRowProps {
  orderID: string;
  orderedDate: string;
  totalValue: string;
  itemsCount: string;
  arrivedAt: string;
  serveType:string;
  serveTime:string;
  status: string;
}

export default function OrderRow({
  orderID,
  orderedDate,
  totalValue,
  itemsCount,
  arrivedAt,
  serveType,
  serveTime,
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
      {
        serveType==="pickUp"?
        <View style={styles.arrivedAtStyle}><Text style={styles.cellText}>{arrivedAt}</Text></View>:
        <View style={styles.arrivedAtStyle}><Text style={styles.cellText}>{serveTime}</Text></View>
      }
      <View style={styles.statusStyle}><Text style={styles.cellText}>
            <FontAwesomeIcon
              icon={
                status==="New"?faStar as IconProp:
                status==="Accepted"?faCheck as IconProp:
                status==="Assigned"?faClock as IconProp:
                status==="Await"?faPersonRunning as IconProp:
                status==="Dispatched"?faCar as IconProp:
                status==="Ready"?faThumbsUp as IconProp:
                status==="Picked"?faSmile as IconProp:
                status==="Delivered"?faHouse as IconProp:
                status==="Returned"?faSadCry as IconProp:
                faTimes as IconProp }
              size={15}
              color="#466E2C"
            />
      </Text></View>
    </Pressable>
  );
}
