import React from "react";
import Navbar from "../Navbar/navbar";
import Login from "../Modal/Login";
import Sell from "../Modal/Sell";
import Cards from "../Cards/Cards";
import { itemsContext } from "../Context/items";

const Home = () => {
  const {
    items,
    openLogin,
    openSell,
    toggleLoginModal,
    toggleSellModal,
  } = itemsContext();

  return (
    <div>
      <Navbar
        toggleModal={toggleLoginModal}
        toggleModalSell={toggleSellModal}
      />

      <Login
        status={openLogin}
        toggleModal={toggleLoginModal}
      />

 
      <Sell
        status={openSell}
        toggelModalSell={toggleSellModal}
        mode="add"
      />

      <Cards
        items={items || []}
        showActions={false}
      />
    </div>
  );
};

export default Home;
