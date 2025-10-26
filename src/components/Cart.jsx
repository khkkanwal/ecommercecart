import React from "react";

function Cart({ items, setIsCartOpen, setItems }) {
  const total = items.reduce((acc, item) => acc + item.price, 0);

  function remove(itemToRemove) {
    const updatedItems = items.filter((item) => item.id !== itemToRemove.id);
    setItems(updatedItems);
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-end z-50">
      <div className="w-80 bg-white h-full shadow-xl p-5 flex flex-col animate-slide-left">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-semibold text-gray-800">🛒 Your Cart</h2>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-500 hover:text-gray-800 text-lg font-bold"
          >
            ✖
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-4">
          {items.length > 0 ? (
            items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center p-3 border rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">{item.title}</p>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
                <button
                  className="text-red-500 hover:text-red-700 text-sm"
                  onClick={() => remove(item)}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 mt-10">
              Your cart is empty 🛍️
            </p>
          )}
        </div>
        <div className="border-t pt-4">
          <p className="text-lg font-semibold text-gray-800 flex justify-between">
            Total: <span>${total.toFixed(2)}</span>
          </p>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-4 transition-all">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
