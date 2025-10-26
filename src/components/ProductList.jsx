import useProducts from "../hooks/useProducts";
import ProductCart from "./ProductCart";

function ProductList({ addToCart, limit = 8 }) {
  const { loading, error, products } = useProducts();

  if (loading)
    return <p className="text-center text-xl py-10">Still Loading...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 text-xl">
        Error displaying products
      </p>
    );

  return (
    <div className="container mx-auto px-4 py-6">
      {" "}
      {/* ✅ Added container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.slice(0, limit).map((product) => (
          <ProductCart
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
