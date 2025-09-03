


import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./style.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter products
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const openModal = (product) => {
    setSelectedProduct(product);
    const modal = new window.bootstrap.Modal(
      document.getElementById("productModal")
    );
    modal.show();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4"> Product Listing</h2>

      {/* Category Filter */}
      <div className="mb-4">
        <h3>Select Category</h3>
        <select
          className="form-select w-auto"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product Cards */}
      <div className="row">
        {filteredProducts.map((product) => (
          <div className="col-md-3 mb-2" key={product.id}>
            <div className="card shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
              />
              <h6 className="card-category">{product.category}</h6>
              <div className="card-body">
                <h6 className="card-title">{product.title}...</h6>
                <p className="card-text">₹{product.price}</p>
                <p className="car-rate">{product.rating.rate}</p>


                <button
                  className="btn btn-primary btn-sm"
                  data-bs-toggle="modal"
                  data-bs-target="#productModal"
                  onClick={() => setSelectedProduct(product)}
                >
                  View Details
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="productModal"
        tabIndex="-1"
        aria-labelledby="productModalLabel"
        aria-hidden="true">
        <div className="modal-dialog modal-dialog-scrollable">
          <div className="modal-content">
            {selectedProduct && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title">{selectedProduct.title}</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.title}
                    className="img-fluid mb-3"
                  />
                  <p>
                    <strong>Price:</strong> ₹{selectedProduct.price}
                  </p>
                  <p>
                    <strong>Description:</strong> {selectedProduct.description}
                  </p>
                  <p>
                    <strong>Category:</strong> {selectedProduct.category}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
