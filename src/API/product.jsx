import "./product.css";
import { useState, useEffect } from "react";

function Product() {
  const [products, setProducts] = useState([]);
  const [cheapproducts, setcheapproducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setProducts(data);
      })
      .catch(function (error) {
        console.error("Error:", error);
      });
  }, []);
  function allproduct() {
    setcheapproducts(products);
  }
  function cheapproducts() {
    const cheapproducts = Product.filter(function (item) {
      return item.price < 10;
    });

    setcheapproducts(cheapproducts);
  }
  return (
    <>
      <h1>Product List</h1>

      <div className="product-container">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} width="120" />
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
            <p>Category: {item.category}</p>
          </div>
        ))}
      </div>
      <div>
        <button onClick={"all product"}> Display All</button>
        <button onClick={"cheap product"}> Cheap Products</button>
      </div>
    </>
  );

}
export default Product;
