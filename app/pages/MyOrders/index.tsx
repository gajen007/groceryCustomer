import { selectUserEmail } from "@/app/redux/auth";
import ScrollableCard from "@/components/ScrollableCard";
import { ApiEndPoint } from "@/globals";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { useSelector } from "react-redux";
import OrderRow from "./OrderRow";

interface orderRow {
  orderID: string;
  itemsCount: string;
  orderedDate: string;
  totalValue: string;
  arrivedAt: string;
  serveType:string;
  serveTime:string;
  status:string;
}

const styles = StyleSheet.create({
  tableHeader:{
    flexDirection:'row'
  },
  orderedDateStyle:{
    flex:1,
    marginLeft:25,
    marginTop:5,
  },
  totalValueStyle:{
    flex:1,
    marginLeft:30,
    marginTop:5,
  },
  itemsCountStyle:{
    flex:1,
    marginLeft:10,
    marginTop:5,
  },
  arrivedAtStyle:{
    flex:1,
    marginLeft:10,
    marginTop:5,
  },
  statusStyle:{
    flex:1,
    marginLeft:10,
    marginTop:5,
  },
  columnText:{
    fontSize:15,
    fontWeight:'bold',
    color:'#f3e308ff'
  },
  filterButtonStyle:{
    borderRadius:5,
    paddingLeft:10,
    paddingTop:5,
    paddingBottom:5,
    backgroundColor:'#466E2C'
  }
});


export default function DetailedCart() {
  const [orders,setOrders] = useState<orderRow[]>([]);
  const userEmail = useSelector(selectUserEmail)
  const getMyOrders = async (customerEmail:string) => {
    try {
    const res = await axios.get(`${ApiEndPoint}getMyOrders?customerEmail=`+customerEmail, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    setOrders(await res.data);
  } catch (e: unknown) {
    if (axios.isAxiosError(e)) {
      console.error('Status:', e.response?.status);
      console.error('Raw body:', e.response?.data);  // ← This will show the HTML
      console.error('Request URL:', e.config?.url);  // ← Confirm the actual URL hit
    } else if (e instanceof Error) {
      console.error(e.message);
    } else {
      console.error('An unknown error occurred:', e);
    }
  }
};

useEffect(() => {
  if(userEmail!=null){
    getMyOrders(userEmail);
  }
  else{
    Alert.alert("Please Login!");
    router.push("/pages/Login");
  }
}, []);

  return (
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
      <ScrollableCard
        cardTitle="My Orders"
        themeColor="#466E2C"
        cardTitleColor="#f3e308ff"
        headerTextFontSize={20}
        marginTop={90}
        closeCard={() => {router.push("/")}}
        >
          <View style={styles.tableHeader}>
            <View style={styles.orderedDateStyle}><Pressable style={styles.filterButtonStyle} onPress={()=>{Alert.alert("Can be filtered!")}}><Text style={styles.columnText}>Date</Text></Pressable></View>
            <View style={styles.totalValueStyle}><Pressable style={styles.filterButtonStyle} onPress={()=>{Alert.alert("Can be filtered!")}}><Text style={styles.columnText}>Value</Text></Pressable></View>
            <View style={styles.itemsCountStyle}><Pressable style={styles.filterButtonStyle} onPress={()=>{Alert.alert("Can be filtered!")}}><Text style={styles.columnText}>#Items</Text></Pressable></View>
            <View style={styles.arrivedAtStyle}><Pressable style={styles.filterButtonStyle} onPress={()=>{Alert.alert("Can be filtered!")}}><Text style={styles.columnText}>Time</Text></Pressable></View>
            <View style={styles.statusStyle}><Pressable style={styles.filterButtonStyle} onPress={()=>{Alert.alert("Can be filtered!")}}><Text style={styles.columnText}>Status</Text></Pressable></View>
          </View>
{Array.isArray(orders) && orders.map((order: orderRow) => {
  return (
    <OrderRow
      key={order.orderID}
      orderID={order.orderID}
      orderedDate={order.orderedDate}
      totalValue={order.totalValue}
      itemsCount={order.itemsCount}
      arrivedAt={order.arrivedAt}
      serveType={order.serveType}
      serveTime={order.serveTime}
      status={order.status}
    />
  );
})}
</ScrollableCard>
</ScrollView>);
}