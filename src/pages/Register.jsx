import React, { useState } from "react";
import { db } from "../firebase.js";

import { collection, addDoc } from "firebase/firestore";
import styles from "./Register.module.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    role: "",
    reason: "",
    availability: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "interns"), {
        ...formData,
        referralCode: `REF${Math.floor(1000 + Math.random() * 9000)}`,
        totalDonations: 0,
        timestamp: new Date(),
      });
      alert("Registration Successful!");
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className={`container ${styles.formWrapper}`}>
      <h2 className="text-center mb-4 text-primary">Volunteer Registration</h2>
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <input
            className="form-control"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
        </div>
        <div className="col-12">
          <input
            className="form-control"
            name="role"
            placeholder="Preferred Role"
            onChange={handleChange}
          />
        </div>
        <div className="col-12">
          <textarea
            className="form-control"
            name="reason"
            placeholder="Why do you want to volunteer?"
            onChange={handleChange}
          ></textarea>
        </div>
        <div className="col-12">
          <input
            className="form-control"
            name="availability"
            placeholder="Availability (days/time)"
            onChange={handleChange}
          />
        </div>
        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary px-5">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Register;
