import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
const Nav = ({ cartCount, Open}) => {
  return (
    <nav className="bg-blue-300 flex justify-between p-4">
      <h2 className=" text-black text-lg font-bold text">Product List</h2>
      <button onClick={Open} className="relative">
        <FontAwesomeIcon
          
          icon={faCartShopping}
          size="2x"
          style={{ color: "#333" }}
        />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-700 text-xs rounded-full px-2">
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
};

export default Nav;
