import { initializeApp } from "firebase/app";
import { getAuth ,GoogleAuthProvider ,signOut } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getFirestore, getDocs,updateDoc,deleteDoc, Firestore, doc} from "firebase/firestore";
import { ToastContainer, toast } from 'react-toastify';

const firebaseConfig = {
  apiKey: "AIzaSyBLD0O5IIL-_qUG2lsnhSFPulr8aJFdgk8",
  authDomain: "olx-clone-eecdd.firebaseapp.com",
  projectId: "olx-clone-eecdd",
  storageBucket: "olx-clone-eecdd.firebasestorage.app",
  messagingSenderId: "532619106234",
  appId: "1:532619106234:web:3fc49a522c9bf5af6baf83"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const db = getFirestore(app);
const fetchFromFirestore = async () => {
  try {
    const productsCollection = collection(db, "products");
    const productSnapshot = await getDocs(productsCollection);
    const productList = productSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return productList; 
  } catch (error) {
    console.error("Error fetching products from firestore", error);
    toast.error("Error fetching products from firestore")
    return [];
  }
};

const logout=async()=>{
  try {
    signOut(auth)
    
  } catch (error) {
    console.error("Sign out error", error);
  }
    
  
}

const updateProduct=async (id,updateData) => {
    try {
      const docRef=doc(db,"products",id)
      await updateDoc(docRef,updateData)
      return { success: true };
    } catch (error) {
   
      console.error("Error updating item:",error)
    } 
}

const handleDelete = async (id, setItems) => {
  try {

    await deleteDoc(doc(db, "products", id));
    setItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );
  } catch (error) {
    console.error("Error deleting document:", error);
  }
};

export { auth, provider, storage, db, fetchFromFirestore,logout ,updateProduct,handleDelete};
