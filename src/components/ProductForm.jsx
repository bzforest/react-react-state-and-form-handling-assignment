import { useState } from "react";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name) newErrors.name = "Name is required.";
    if (!formData.image) newErrors.image = "Image is required.";

    if (!formData.price) {
      newErrors.price = "Price is required.";
    } else if (Number(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }

    if (!formData.description)
      newErrors.description = "Description is required.";

    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(JSON.stringify(formData, null, 2));
    }
  }
  
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        {errors.name && <p>{errors.name}</p>}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleChange}
          />
        </label>
        {errors.image && <p>{errors.image}</p>}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
          />
        </label>
        {errors.price && <p>{errors.price}</p>}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            name="description"
            placeholder="Enter description here"
            rows={4}
            cols={30}
            value={formData.description}
            onChange={handleChange}
          />
        </label>
        {errors.description && <p>{errors.description}</p>}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {errors.email && <p>{errors.email}</p>}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;