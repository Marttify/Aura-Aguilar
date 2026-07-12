import {initializeApp} from "firebase/app";
import {getFirestore, doc, setDoc} from "firebase/firestore";
import {products} from "./src/data/products_test.js";
import dotenv from "dotenv";
dotenv.config();

// Tu configuración
const firebaseConfig = {
  apiKey: process.env.VITE_API_KEY,
  authDomain: process.env.VITE_AUTH_DOMAIN,
  projectId: process.env.VITE_PROJECT_ID,
  storageBucket: process.env.VITE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_APP_ID,
  measurementId: process.env.VITE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function uploadProducts() {
  try {
    for (const product of products) {
      await setDoc(
        doc(db, "products", product.sku), // usa el SKU como ID
        product
      );

      console.log(`✔ ${product.name} cargado`);
    }

    console.log("✅ Colección creada correctamente.");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

uploadProducts();