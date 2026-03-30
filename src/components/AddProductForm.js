import React, { useState, useRef } from "react";

function AddProductForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");


  const [titleError, setTitleError] = useState("");
  const [priceError, setPriceError] = useState("");
  const [imageError, setImageError] = useState("");
  const [descriptionError, setDescriptionError] = useState("");

  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setImageError("Please add image");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setImageError("");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    if (title === "") {
      setTitleError("Please enter product title");
      valid = false;
    } else {
      setTitleError("");
    }
    
    if (description === "") {
      setDescriptionError("Please enter description");
      valid = false;
    } else {
      setDescriptionError("");
    }

    if (price === "") {
      setPriceError("Please enter price");
      valid = false;
    } else {
      setPriceError("");
    }

    if (image === "") {
      setImageError("Please upload image");
      valid = false;
    } else {
      setImageError("");
    }

    if (!valid) return;

    const newProduct = {
      id: Date.now(),
      title,
      description,
      price,
      image
    };

    onAdd(newProduct);

    setTitle("");
    setDescription("");
    setPrice("");
    setImage("");
    fileInputRef.current.value = "";
  };

  return (
  <div className="form-wrapper">
      <h2 className="form-title">Add New Product</h2>

    <form onSubmit={handleSubmit} className="form">

      <div className="form-group">
        <input
          type="text"
          placeholder="Product title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {titleError && <p className="error">{titleError}</p>}
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {descriptionError && <p className="error">{descriptionError}</p>}
      </div>

      <div className="form-group">
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        {priceError && <p className="error">{priceError}</p>}
      </div>

      <div className="form-group">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          ref={fileInputRef}
        />
        {imageError && <p className="error">{imageError}</p>}
      </div>
      
              {image && (
        <img
          src={image}
          alt="Preview"
          className="preview"
        />
      )}
      
      <div>
      <button type="submit">Add Product</button>
      </div>
  </form>
  </div>
  );
}

export default AddProductForm;