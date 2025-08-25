import React, { useEffect, useState } from "react";

const Productpage = () => {
  const [products, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, seterror] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch("https://api.escuelajs.co/api/v1/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json(); // ✅ await add
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
        seterror(err.message);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-xl shadow-md p-4 flex flex-col items-center bg-white hover:shadow-lg transition"
        >
          <img
            src={product.images[0]} // ✅ fixed: API returns images array
            alt={product.title}
            className="w-32 h-32 object-contain mb-4"
          />
          <h2 className="text-lg font-semibold text-center mb-2 line-clamp-2">
            {product.title}
          </h2>
          <p className="text-green-600 font-bold text-xl mb-2">
            ${product.price}
          </p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Buy
          </button>
        </div>
      ))}
    </div>
  );
};

export default Productpage;
