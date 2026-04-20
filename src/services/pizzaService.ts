import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase.ts';
import { Pizza } from '../types.ts';

const COLLECTION = 'pizzas';

export const pizzaService = {
  async getPizzas() {
    try {
      const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pizza));
    } catch (error) {
      console.error("Failed to fetch pizzas:", error);
      return [];
    }
  },

  subscribeToPizzas(callback: (pizzas: Pizza[]) => void) {
    const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const pizzas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Pizza));
      callback(pizzas);
    }, (error) => {
      console.error("Pizza subscription error:", error);
    });
  },

  async addPizza(pizza: Omit<Pizza, 'id' | 'createdAt'>) {
    return await addDoc(collection(db, COLLECTION), {
      ...pizza,
      available: true,
      createdAt: serverTimestamp()
    });
  },

  async updatePizza(id: string, pizza: Partial<Pizza>) {
    const docRef = doc(db, COLLECTION, id);
    await updateDoc(docRef, pizza);
  },

  async deletePizza(id: string) {
    const docRef = doc(db, COLLECTION, id);
    await deleteDoc(docRef);
  },

  async seedInitialData() {
    const existing = await this.getPizzas();
    const validExisting = existing.filter(p => !!p.image && p.image.trim() !== '');
    if (validExisting.length >= 12) return;

    const initialPizzas: Omit<Pizza, 'id' | 'createdAt'>[] = [
      {
        name: "Chicken Tikka Supreme",
        description: "Juicy chicken tikka chunks with onions, green peppers, and special Karachi spices.",
        price: 990,
        category: "Chicken",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Fajita Extreme",
        description: "Spicy fajita chicken with capsicum, onions, jalapenos, and premium mozzarella.",
        price: 1050,
        category: "Chicken",
        image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Malai Boti Special",
        description: "Creamy white sauce based chicken malai boti for a melt-in-the-mouth feel.",
        price: 1150,
        category: "Special",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "BBQ Blaze",
        description: "Smoky BBQ chicken, roasted onions, and a drizzle of tangy BBQ sauce.",
        price: 1100,
        category: "Chicken",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Afghani Delight",
        description: "Authentic Afghani tikka with a mild blend of traditional herbs and yogurt.",
        price: 1120,
        category: "Special",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Veggie Garden",
        description: "Golden corn, black olives, fresh mushrooms, green peppers, and red onions.",
        price: 850,
        category: "Veggie",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Euro Salami",
        description: "Premium beef salami, pepperoni slices, and a dash of Italian herbs.",
        price: 1250,
        category: "Meat",
        image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Cheese Explosion",
        description: "A decadent blend of Mozzarella, Cheddar, and Parmesan with garlic butter.",
        price: 900,
        category: "Veggie",
        image: "https://images.unsplash.com/photo-1548365328-8c6db3220e4c?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Peri Peri Hot",
        description: "Fiery peri peri chicken with red bird's eye chili and onions.",
        price: 1100,
        category: "Chicken",
        image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Kebab Feast",
        description: "Traditional seekh kebab chunks with mint chutney drizzle and sliced onions.",
        price: 1200,
        category: "Meat",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Creamy Melt",
        description: "Soft grilled chicken with a specialized creamy mayo-dairy based base.",
        price: 1180,
        category: "Special",
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=800",
        available: true
      },
      {
        name: "Sriracha Punch",
        description: "Sweet and spicy sriracha chicken with spring onions and sesame seeds.",
        price: 1150,
        category: "Chicken",
        image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800",
        available: true
      }
    ];

    for (const p of initialPizzas) {
      await this.addPizza(p);
    }
  }
};
