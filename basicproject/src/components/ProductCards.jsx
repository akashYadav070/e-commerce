import React, { useEffect, useState } from "react";
import "./ProductCards.css";

const API = "http://localhost:5000/api/products";

const initialState = {
  name: "",
  type: "",
  price: "",
  discountPrice: "",
  description: "",
  image: "",
};

function ProductCards() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialState);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Get all products
  const fetchProducts = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("Fetch Error:", error);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Open empty form
  const handleAddNew = () => {
    setForm(initialState);
    setEditingId(null);
    setShowForm(true);
  };

  // Save or Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId ? `${API}/${editingId}` : API;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        alert("Product save nahi hua");
        return;
      }

      // Refresh product list
      await fetchProducts();

      // Reset form
      setForm(initialState);
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      console.log("Save Error:", error);
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setForm({
      name: product.name || "",
      type: product.type || "",
      price: product.price || "",
      discountPrice: product.discountPrice || "",
      description: product.description || "",
      image: product.image || "",
    });

    setEditingId(product._id);
    setShowForm(true);

    // Scroll to form
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      await fetchProducts();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  return (
    <div className="container">
      <h1>Product CRUD</h1>

      <button className="add-btn" onClick={handleAddNew}>
        Add Product
      </button>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <h2 className="form-title">
            {editingId ? "Update Product" : "Add New Product"}
          </h2>

          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Product Type</label>
          <input
            type="text"
            name="type"
            placeholder="Enter product type"
            value={form.type}
            onChange={handleChange}
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            placeholder="Enter original price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <label>Discount Price</label>
          <input
            type="number"
            name="discountPrice"
            placeholder="Enter discounted price"
            value={form.discountPrice}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter product description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <label>Image URL</label>
          <input
            type="text"
            name="image"
            placeholder="Paste image URL here"
            value={form.image}
            onChange={handleChange}
            required
          />

          <button type="submit" className="save-btn">
            {editingId ? "Update Product" : "Save Product"}
          </button>
        </form>
      )}

      <div className="card-container">
        {products.map((product) => (
          <div className="card" key={product._id}>
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h2>{product.name}</h2>
            <p><strong>Type:</strong> {product.type}</p>
            <p><strong>Price:</strong> ₹{product.price}</p>
            <p><strong>Discount Price:</strong> ₹{product.discountPrice}</p>
            <p>{product.description}</p>

            <button
              className="edit-btn"
              onClick={() => handleEdit(product)}
            >
              Update
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDelete(product._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCards;