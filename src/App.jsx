import React from "react";
import AddToCart from "./Components/AddToCart";
import Nav from "./Components/Nav";
import { useState } from "react";
import Cart from "./Components/Cart";

const App = () => {
  const [cartItems, setcartItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const Open = () => setIsModalOpen(true);
  const Close = () => setIsModalOpen(false);

  return (
    <>
      <Nav cartCount={cartItems.length} Open={Open} />
      <AddToCart cartItems={cartItems} setcartItems={setcartItems} />
      <Cart
        cartItems={cartItems}
        setcartItems={setcartItems}
        isModalOpen={isModalOpen}
        Close={Close}
      />
    </>
  );
};

export default App;
