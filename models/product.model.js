import { db } from "../config/firebase.config.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc,
  query,
  where
} from "firebase/firestore";

const productsCol = collection(db, "products");

export async function getAllProductsModel() {
  const snapshot = await getDocs(productsCol);
  return snapshot.docs.map(d => d.data());
}

export async function getProductByIdModel(id) {
  const q = query(productsCol, where("id", "==", id));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  return snapshot.docs[0].data();
}

export async function createProductModel(product) {
  const docRef = await addDoc(productsCol, product);
  return { firestoreId: docRef.id, ...product };
}

export async function deleteProductByIdModel(id) {
  const q = query(productsCol, where("id", "==", id));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return false;
  const firestoreId = snapshot.docs[0].id;
  await deleteDoc(doc(db, "products", firestoreId));
  return true;
}