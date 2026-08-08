import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import axios from "axios";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text
} from "react-native";
import OrderedProduct from './OrderedProduct';

interface OrderedProduct{
    productID:string;
    productName:string;
    imageURL:string;
    description:string;
    unitPrice:string;
    quantity:string;
}

const styles = StyleSheet.create({

});

export default function DetailedCart() {
  const { orderID } = useLocalSearchParams<{ orderID: string }>();
  const [orderedProducts,setOrderedProducts] = useState<OrderedProduct[]>([]);
  const [totalValue,setTotalValue] = useState<string>("");
  const [orderedDate,setOrderedDate] = useState<string>("");
  
  const getSingleOrder = async (orderID:string) => {
    try {
    const res = await axios.get(`${ApiEndPoint}getSingleOrder?orderID=`+orderID, {
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      }
    });
    const orderData = await res.data;
    setOrderedDate(orderData.orderedDate);
    setTotalValue(orderData.totalValue);
    setOrderedProducts(orderData?.listedProducts);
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
              {Array.isArray(orderedProducts) && orderedProducts.map((orderedProduct: OrderedProduct) => {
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
</ScrollableCard>
<Text style={{marginTop:10,marginLeft:10,fontWeight:'bold',fontSize:15}}>Total Value: ${totalValue}</Text>
</ScrollView>
      
);
}