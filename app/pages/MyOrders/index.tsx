import ScrollableCard from "@/app/components/ScrollableCard";
import { ApiEndPoint } from "@/app/globals/ApiEndPoint";
import { selectAuthToken } from "@/app/redux/auth";
import { useEffect, useState } from "react";
import {
  Alert,
  ScrollView
} from "react-native";
import { useSelector } from "react-redux";
import OrderRow from "./OrderRow";

interface orderRow {
  databaseId: number;
  orderNumber: string;
  date: string; // GraphQL returns date as string
  total: string; // WooCommerce returns total as "$120.00" string
  lineItems: {
    nodes: {
      quantity: number;
      total: string;
    }[];
  };
}

export default function DetailedCart() {
  const [orders,setOrders] = useState<orderRow[]>([]);
  const jwt = useSelector(selectAuthToken);

const getOrdersByJWT = async (JSONWEBTOKEN: string) => {

  const ordersQuery = `
  query {
    customer {
      orders {
        nodes {
          databaseId
          orderNumber
          status
          total
        }
      }
    }
  }
`;
const ordersRes = await fetch(ApiEndPoint, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${JSONWEBTOKEN}`,
  },
  body: JSON.stringify({ query: ordersQuery }),
});
const ordersResult = await ordersRes.json();
console.log("Orders test:", JSON.stringify(ordersResult, null, 2));

const query = `
  query GetMyOrders {
    customer {
      orders {
        nodes {
          databaseId
          orderNumber
          date
          total
          lineItems {
            nodes {
              quantity
              total
            }
          }
        }
      }
    }
  }
`;

  try {
    const response = await fetch(ApiEndPoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${JSONWEBTOKEN}`, // 👈 JWT identifies the user
      },
      body: JSON.stringify({ query }),
    });

    const result = await response.json();

    if (result.errors) {
      console.error("Orders fetch error:", result.errors[0].message);
      Alert.alert("Error", "Failed to fetch orders.");
      return;
    }
console.log(result.data?.customer?.orders?.nodes);
setOrders(result.data?.customer?.orders?.nodes ?? []);
  } catch (error) {
    console.error("Network error:", error);
    Alert.alert("Network Error", "Please try again.");
  }
};

useEffect(() => {
  if (!jwt) return;
  getOrdersByJWT(jwt);
}, [jwt]);

  return (
    <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
      <ScrollableCard
        cardTitle="My Orders"
        themeColor="#466E2C"
        cardTitleColor="#f3e308ff"
        headerTextFontSize={20}
        marginTop={90}
        closeCard={() => {Alert.alert("Dummy")}}
        >
          {
            Array.isArray(orders) && orders.map((order: orderRow) => {
  return (
    <OrderRow
      key={order.databaseId.toString()}
      databaseId={order.databaseId}
      orderedDate={new Date(order.date).toString()}
      totalValue={parseFloat(order.total.replace(/[^0-9.]/g, ""))}
      itemsCount={order.lineItems.nodes.length}
    />
  );
})
          }
</ScrollableCard>
    </ScrollView>);

  }
