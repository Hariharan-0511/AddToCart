import React from "react";

const Cart = ({ cartItems, setcartItems, isModalOpen, Close }) => {
  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setcartItems(updatedCart);
  };

  if (!isModalOpen) return null;

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );
  const discount = total * 0.1;
  const finalPrice = total - discount;

  return (
    
    <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center z-50">
      
      /* modal */
      <div className="bg-white w-11/12 md:w-2/3 lg:w-1/2 p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4 text-center">🛒 Your Cart</h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty 😢</p>
        ) : (
          <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-2"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <h3 className="font-semibold text-sm line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-blue-600 font-medium">${item.price}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}

            /* Totals */
            <div className="mt-4 text-right font-serif">
              <p className="font-bold text-green-500">
                Total: ${total.toFixed(2)}
              </p>
              <p className="font-bold text-red-600">
                Discount (10%): ${discount.toFixed(2)}
              </p>
              <p className="font-bold text-red-800">
                Final Price: ${finalPrice.toFixed(2)}
              </p>
            </div>
          </div>
        )}
      </div>

      /* ✅ Close button centered BELOW modal */
      <button
        onClick={Close}
        className="mt-6 bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 text-lg text-center"
      >
        Close
      </button>
    </div>
  );
};

export default Cart;
