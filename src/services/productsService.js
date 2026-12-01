import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  startAfter,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productsRef = collection(db, "products");

export const getProducts = async () => {
  const snapshot = await getDocs(productsRef);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
};

export const subscribeProducts = (onData, onError) => {
  return onSnapshot(
    productsRef,
    (snapshot) => {
      const products = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      onData(products);
    },
    (error) => {
      console.error("Error al escuchar productos:", error);
      if (onError) onError(error);
    }
  );
};

export const subscribeInitialProducts = (pageSize, onData, onError) => {
  const q = query(productsRef, orderBy("title"), limit(pageSize));

  return onSnapshot(
    q,
    (snapshot) => {
      const products = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));
      const lastVisible = snapshot.docs[snapshot.docs.length - 1] ?? null;
      const hasMore = snapshot.docs.length === pageSize;
      onData({ products, lastVisible, hasMore });
    },
    (error) => {
      console.error("Error al escuchar productos paginados:", error);
      if (onError) onError(error);
    }
  );
};

export const getMoreProducts = async (lastVisible, pageSize) => {
  const q = query(
    productsRef,
    orderBy("title"),
    startAfter(lastVisible),
    limit(pageSize)
  );
  const snapshot = await getDocs(q);
  const products = snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
  const nextLastVisible = snapshot.docs[snapshot.docs.length - 1] ?? null;
  const hasMore = snapshot.docs.length === pageSize;

  return { products, lastVisible: nextLastVisible, hasMore };
};

export const getProductById = async (id) => {
  const productRef = doc(productsRef, id);
  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) {
    return null;
  }

  return { id: snapshot.id, ...snapshot.data() };
};

export const subscribeProductById = (id, onData, onError) => {
  const productRef = doc(productsRef, id);

  return onSnapshot(
    productRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        onData(null);
        return;
      }
      onData({ id: snapshot.id, ...snapshot.data() });
    },
    (error) => {
      console.error("Error al escuchar producto por ID:", error);
      if (onError) onError(error);
    }
  );
};

export const getByCategory = async (category) => {
  const queryRef = category
    ? query(productsRef, where("genres", "array-contains", category))
    : productsRef;

  const snapshot = await getDocs(queryRef);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
};

export const createProduct = async (productData) => {
  const docRef = await addDoc(productsRef, productData);
  return docRef.id;
};

export const updateProduct = async (id, productData) => {
  const productRef = doc(productsRef, id);
  await updateDoc(productRef, productData);
};

export const deleteProduct = async (id) => {
  const productRef = doc(productsRef, id);
  await deleteDoc(productRef);
};
