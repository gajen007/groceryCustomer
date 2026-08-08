import ScrollableCard from "@/components/ScrollableCard";
import { ApiEndPoint } from "@/globals";
import axios from "axios";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import OrderedProduct from './OrderedProduct';

interface op{
    productID:string;
    productName:string;
    imageURL:string;
    description:string;
    unitPrice:string;
    quantity:string;
}

interface stage{
  key:number;
  status:string;
}

const styles = StyleSheet.create({
  circleStyle:{
    borderWidth:1,
    borderColor:'#466E2C',
    borderRadius:'50%',
    justifyContent: "center",
    alignItems: "center",
    width:50,
    height:50,
    marginLeft:20,
    marginBottom:5,
  },
  circleText:{
    fontSize:10,
  },
  chatLink:{
    backgroundColor:'#466E2C',
    padding:10,
    borderRadius:5,
    margin:10,
  },
  chatText:{
    color:'#f3e308ff',
    fontWeight:'bold',
  }
});

//type OrderPickupStatus = 'New' | 'Accepted' | 'Ready' | 'Picked';
//type OrderDeliveryStatus = 'New' | 'Accepted' | 'Await' | 'Assigned' | 'Dispatched' | 'Delivered';

export default function DetailedCart() {
  const { orderID } = useLocalSearchParams<{ orderID: string }>();
  const [orderedProducts,setOrderedProducts] = useState<op[]>([]);
  const [totalValue,setTotalValue] = useState<string>("");
  const [serveType,setServeType] = useState<string>("");
  const [orderedDate,setOrderedDate] = useState<string>("");
  const [deliveredAt,setDeliveredAt] = useState<string>("N/A");
  const [orderStatus,setOrderStatus] = useState<string>("");
  const [stagesOfPickup] = useState<stage[]>([{key:1,status:'New'},{key:2,status:'Accepted'},{key:3,status:'Ready'},{key:4,status:'Picked'}]);
  const [stagesOfDelivery] = useState<stage[]>([{key:1,status:'New'},{key:2,status:'Accepted'},{key:3,status:'Await'},{key:4,status:'Assigned'},{key:5,status:'Dispatched'},{key:6,status:'Delivered'}]);

  const getSingleOrder = async (orderID:string) => {
    try {
    const res = await axios.get(`${ApiEndPoint}getSingleOrderForCustomer?orderID=`+orderID, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    const orderData = await res.data;
    setOrderedDate(orderData.orderedDate);
    setTotalValue(orderData.totalValue);
    setServeType(orderData.serveType);
    setOrderedProducts(orderData?.listedProducts);
    setOrderStatus(orderData.status);
    const assignment = orderData.assignment;
    setDeliveredAt(assignment?.deliveredOrReturned);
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

const fillCircle = (key: number, orderStatus: string): string => {
  const currentStageKey = stagesOfDelivery.find(
    (s) => s.status === orderStatus
  )?.key ?? 0;
  return key <= currentStageKey ? "#466E2C" : "#f3e308ff";
};

const circleText = (key: number, orderStatus: string): string => {
  const currentStageKey = stagesOfDelivery.find(
    (s) => s.status === orderStatus
  )?.key ?? 0;
  return key <= currentStageKey ? "#f3e308ff" : "#466E2C";
};

useEffect(() => {
  if(orderID!=null){
    getSingleOrder(orderID);
  }
}, []);
  return (
      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
      <ScrollableCard
        cardTitle={`Order Made on: ${orderedDate}`}
        themeColor="#466E2C"
        cardTitleColor="#f3e308ff"
        headerTextFontSize={20}
        marginTop={90}
        closeCard={() => {router.push("/pages/MyOrders")}}
        >
              {Array.isArray(orderedProducts) && orderedProducts.map((orderedProduct: op) => {
      return (
        <OrderedProduct
          key={orderedProduct.productID}
          productID={orderedProduct.productID}
          productName = {orderedProduct.productName}
          unitPrice={orderedProduct.unitPrice}
          quantity={orderedProduct.quantity}
          imageURL={orderedProduct.imageURL}
        />
      );
    })}
    <View style={{flexDirection:'row'}}>
      <Text style={{marginTop:10,marginLeft:10,fontWeight:'bold',fontSize:15, color:'#466E2C'}}>Total Value: ${totalValue}</Text>
      <Text style={{marginTop:10,marginLeft:10,fontWeight:'bold',fontSize:15, color:'#466E2C'}}>
        {orderStatus==="New"?"Pending":
        orderStatus==="Accepted"?"Preparing...":
        orderStatus==="Ready"?"Ready!":
        orderStatus==="Picked"?"Picked":
        orderStatus==="Assigned"?"Driver has been assigned":
        orderStatus==="Dispatched"?"Order Dispatched":
        orderStatus==="Delivered"?"Delivered at "+deliveredAt:null
        }
      </Text>
    </View>
    {
      serveType==="delivery"?
      <View>
      <View style={{marginTop:5,flexDirection:'row'}}>
        {
          Array.isArray(stagesOfDelivery)&&stagesOfDelivery.map((s:stage)=>{
            return <View key={s.key} style={[styles.circleStyle,{backgroundColor:fillCircle(s.key, orderStatus)}]}><Text style={[styles.circleText,{color:circleText(s.key, orderStatus)}]}>{s.status}</Text></View>
          })
        }
      </View>
      <View style={{marginTop:5,flexDirection:'row'}}>
                {
                    orderStatus==="New"||orderStatus==="Accepted"||orderStatus==="Await"||orderStatus==="Assigned"?
                    <Pressable onPress={()=>router.push({pathname:"/pages/Chat/SingleChatScreen",params:{orderID, opponentType: "merchant"}})} style={styles.chatLink}><Text style={styles.chatText}>Chat with Merchant</Text></Pressable>:
                        orderStatus==="Dispatched"?<Pressable onPress={()=>router.push({pathname:"/pages/Chat/SingleChatScreen",params:{orderID, opponentType: "driver"} })} style={styles.chatLink}><Text style={styles.chatText}>Chat with Driver</Text></Pressable>:null
                }
      </View>
      </View>:
      <View style={{marginTop:5,flexDirection:'row'}}>
        {
          Array.isArray(stagesOfPickup)&&stagesOfPickup.map((s:stage)=>{
            return <View key={s.key} style={[styles.circleStyle,{backgroundColor:fillCircle(s.key, orderStatus)}]}><Text>X</Text></View>
          })
        }
      </View>
    }
</ScrollableCard>

</ScrollView>
      
);
}