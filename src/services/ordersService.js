import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

const ordersRef = collection(db, "orders");

export const createOrder = async (orderData) => {
  const docRef = await addDoc(ordersRef, {
    ...orderData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const subscribeOrders = (onData, onError) => {
  const q = query(ordersRef, orderBy("createdAt", "desc"));

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      onData(orders);
    },
    (error) => {
      console.error("Error al escuchar órdenes:", error);
      if (onError) onError(error);
    }
  );
};
