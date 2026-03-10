import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../productSlice"; // your Redux slice
import "./AddProduct.css";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();

    if (!name || !category || !price || !stock) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      addProduct({
        id: Date.now(),
        name,
        category,
        price: parseFloat(price),
        stock: parseInt(stock),
      })
    );

    alert("Product added successfully!");
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
  };

  return (
    <form className="add-product-form" onSubmit={handleAdd}>
      <h2>Add New Product</h2>

      <label>Name</label>
      <input
        type="text"
        placeholder="Enter product name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label>Category</label>
      <input
        type="text"
        placeholder="Enter category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <label>Price</label>
      <input
        type="number"
        placeholder="Enter price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <label>Stock</label>
      <input
        type="number"
        placeholder="Enter stock quantity"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
      />

      <button type="submit">Add Product</button>
    </form>
  );
}
