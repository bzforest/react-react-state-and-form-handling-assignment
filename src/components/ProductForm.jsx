import { useState } from "react";

function ProductForm() {

  const [name , setName] = useState("")
  const [imgSrc , setImgSrc] = useState("")
  const [price , setPrice] = useState("")
  const [desText , setDesText] = useState("")
  const [email , setEmail] = useState("")
  const [isError , setIsError] = useState({})

  const validationForm = () => {

    let errors = {};                  //  กล่องเก็บ error ชั่วคราว
    let isValid = true;     // ค่าเริ่มต้นว่า ผ่าน ไว้ก่อน
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!name) {                  // ถ้า name ไม่มีข้อมูล
      errors.name = "Name is required.";    // .name เป็นตัวบอกว่า ให้ขึ้นคำที่ช่อง name นะ
      isValid = false;      // แจ้งค่าออกมาเป็น false ว่าไม่ผ่าน เพราะ ช่องว่าง
    }

    if (!imgSrc) {
      errors.imgSrc = "Image URL is required."
      isValid = false;
    }

    if (!price) {
      errors.price = "Price is required."
      isValid = false;
    } else if (Number(price) < 0) {
        errors.price = "Price cannot be less than 0."
        isValid = false;
    }

    if (!desText) {
      errors.desText = "Description is required."
      isValid = false;
    }

    if (!email) {
      errors.email = "Email is required."
    } else if (!emailPattern.test(email)) {
      errors.email = "Invalid email format."
      isValid = false
    }

    setIsError(errors);  // อัปเดต State Error ทีเดียว
    return isValid;   // ส่งค่ากลับว่า ผ่าน (true) หรือ ไม่ผ่าน (false)
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (validationForm()) {  // ถ้า validationForm ผ่านแล้ว
        const data = {
          name: name,
          Image: imgSrc,
          price: price,
          description: desText,
          email: email,
        };
        alert(JSON.stringify(data));
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>

      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(event) => {setName(event.target.value)}}
          />
        </label>
        {isError.name && (
          <div className="error-message" 
          style={{
            backgroundColor: "hsl(0, 76.50%, 33.30%)",
            color: "white",
            width: "150px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0px 8px 5px black",
            }}>
            {isError.name}       {/* ตรงนี้คือการแสดง Error ถ้ามี error ของ name ให้โชว์ตัวหนังสือสีแดง ตัวหนังสือที่ตั้งค่าไว้ก่อนหน้านี้ */}
          </div>
        )}
      </div>

      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(event) => {setImgSrc(event.target.value)}}
          />
        </label>
        {isError.imgSrc && (
          <div className="error-message" style={{
            backgroundColor: "hsl(0, 76.50%, 33.30%)",
            color: "white",
            width: "210px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0px 8px 5px black",
            }}>
            {isError.imgSrc}
          </div>
        )}
      </div>

      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(event) => {setPrice(event.target.value)}}
          />
        </label>
        {isError.price && (
          <div className="error-message" style={{
            backgroundColor: "hsl(0, 76.50%, 33.30%)",
            color: "white",
            width: "155px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0px 8px 5px black",
            }}>
          {isError.price}
        </div>
        )}
      </div>

      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(event) => {setDesText(event.target.value)}}
            rows={4}
            cols={30}
          />
        </label>
        {isError.desText && (
          <div className="error-message" style={{
            backgroundColor: "hsl(0, 76.50%, 33.30%)",
            color: "white",
            width: "200px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0px 8px 5px black",
            }}>
          {isError.desText}
        </div>
        )}
      </div>

      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            onChange={(event) => {setEmail(event.target.value)}}
          />
        </label>
        {isError.email && (
          <div className="error-message" style={{
            backgroundColor: "hsl(0, 76.50%, 33.30%)",
            color: "white",
            width: "160px",
            height: "40px",
            alignItems: "center",
            justifyContent: "center",
            display: "flex",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "18px",
            boxShadow: "0px 8px 5px black",
            }}>
          {isError.email}
        </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
