import { db } from "../Firebase/Firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";

const Context = createContext(null);
export const itemsContext = () => useContext(Context);

export const ItemsContextProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [openLogin, setOpenLogin] = useState(false);
  const [openSell, setOpenSell] = useState(false);

  const toggleLoginModal = () => setOpenLogin(prev => !prev);
  const toggleSellModal = () => setOpenSell(prev => !prev);

  useEffect(() => {
    const productsRef = collection(db, "products");

    const unsubscribe = onSnapshot(productsRef, snapshot => {
      const products = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setItems(products);
    });

    return () => unsubscribe();
  }, []);

  return (
    <Context.Provider
      value={{
        items,
        setItems,
        openLogin,
        openSell,
        toggleLoginModal,
        toggleSellModal,
      }}
    >
      {children}
    </Context.Provider>
  );
};
