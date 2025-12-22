import React from "react";
import { ToastContainer } from "react-toastify";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Pages/home";
import Details from "./components/Details/details";
import ProductPage from './Components/Pages/MyProducts'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<Details />} />
        <Route path="/my-products" element={<ProductPage/>}/>
      </Routes>

      <ToastContainer />
    </>
  );
};

export default App;
