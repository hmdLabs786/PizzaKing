import { collection, addDoc, getDocs, updateDoc, doc, query, orderBy, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase.ts';
import { Order } from '../types.ts';

const COLLECTION = 'orders';

export const orderService = {
  async placeOrder(order: Omit<Order, 'id' | 'createdAt' | 'status'>) {
    return await addDoc(collection(db, COLLECTION), {
      ...order,
      status: 'pending',
      createdAt: serverTimestamp()
    });
  },

  subscribeToOrders(callback: (orders: Order[]) => void) {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const orders = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
      callback(orders);
    });
  },

  async updateOrderStatus(id: string, status: Order['status']) {
    const docRef = doc(db, COLLECTION, id);
    await updateDoc(docRef, { status });
  }
};
