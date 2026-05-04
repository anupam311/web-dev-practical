import { useState, useEffect } from "react";
import { fetchproducts } from "../services/dummyApi";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchproducts();
        setProducts(data.products);
      } catch (err) {
        console.log("An error occurred");
      }
    }

    loadData();
  }, []);

  const visibleProducts = products.slice(startIndex, startIndex + 4);

  function handlePrevious() {
    setStartIndex((prev) => Math.max(0, prev - 4));
  }

  function handleNext() {
    setStartIndex((prev) =>
      Math.min(products.length - 4, prev + 4)
    );
  }

  return (
    <div className="product-page">
      <h1>Products</h1>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.thumbnail} alt={product.title} />
          </div>
        ))}
      </div>

      <div className="buttons">
        <button onClick={handlePrevious} disabled={startIndex === 0}>
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={startIndex + 4 >= products.length}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProductPage;