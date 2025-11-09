import React, { useEffect, useState } from "react";
import axios from "axios";

const AddToCart = ({ cartItems, setcartItems }) => {
  const [item, setItem] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
    .then(res => setItem(res.data))
    .catch(console.log)
  }, []);


  const handleCartToggle = (product) => {
    const exists = cartItems.find((cartItem)=> cartItem.id === product.id);
    if(exists){
      setcartItems(cartItems.filter((cartItem) => cartItem.id !== product.id));
    }
    else{
      setcartItems([...cartItems,product]);
    }
  }
  const isInCart = (id) => cartItems.some((cartItem) => cartItem.id === id);

  return (
    <>
      <div className="bg-blue-600 min-h-screen px-2 py-6 flex justify-evenly flex-wrap gap-4 mb-6">
        {item.map((ele, index) => {
          return (
            <div key={index} className="bg-white w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 rounded-xl shadow-lg p-8 flex flex-col justify-between">
              <div>
                <img src={ele.image} alt="Product" className="w-28 h-44 object-contain mx-auto" />
                </div>
                <div className="text-wrap">
                <h1 className="text-lg text-black font-semibold line-clamp-1">{ele.title}</h1>
                <p className="text-xs text-gray-400 font-light line-clamp-3">
                  {ele.description}
                </p>
                </div>
              <div className="flex justify-between mt-4">
                <h2 className="text-lg font-bold text-black text-left">
                  {"$" + ele.price}
                </h2>
                <button className="bg-blue-400 text-white font-medium text-sm px-3 py-1 rounded-lg" onClick={() => handleCartToggle(ele)}>
                  {isInCart(ele.id)?"Remove": "Add To Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default AddToCart;
