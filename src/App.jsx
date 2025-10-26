import { useState } from "react";
import "./App.css";
import { ProductList, ProductCart, Footer } from "./components";
import useProducts from "./hooks/useProducts";
import Cart from "./components/Cart";

function App() {
  const [items, setItems] = useState([]);
  const { loading, error, products } = useProducts();
  const [isCartOpen, setIsCartOpen] = useState(false);

  function addToCart(product) {
    setItems((prev) => [...prev, product]);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200">
      <nav className="bg-white shadow-md py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 px-4 tracking-wide">
            Mini E-Commerce
          </h1>
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-blue-600 mr-5 hover:bg-blue-700 transition-all duration-200 text-white px-5 py-2 rounded-lg shadow-md"
          >
            🛒 Cart ({items.length})
          </button>
        </div>
      </nav>

      {/* Main Heading */}
      <div className="text-center mt-10 mb-6">
        <h2 className="text-4xl font-extrabold text-gray-800">
          Find Your Favorite Products
        </h2>
        <p className="text-gray-600 mt-2">
          Add items to your cart and see them in real-time!
        </p>
      </div>

      <div className="container mx-auto px-4">
        <ProductList addToCart={addToCart} />
      </div>

      {isCartOpen && (
        <Cart items={items} setIsCartOpen={setIsCartOpen} setItems={setItems} />
      )}
      <Footer />
    </div>
  );
}

export default App;
