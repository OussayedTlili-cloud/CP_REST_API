import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../../JS/Actions/contact"; // Changé: plus d'importation de Components/Add
import { useNavigate } from "react-router-dom";

const Add = () => {
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addContact(contact));
    navigate("/contacts");
  };

  return (
    <div className="add-container">
      <h1>Add Contact</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={contact.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={contact.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={contact.phone}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Contact</button>
      </form>
    </div>
  );
};

export default Add;