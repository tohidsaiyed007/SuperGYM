import React, { useState } from "react";
import "./Admissions.css";

import { useNavigate } from "react-router-dom";

import {
  Camera,
  UserPlus,
  ArrowLeft,
  Save,
  Calendar,
  IndianRupee,
  CreditCard
} from "lucide-react";

const Admissions = () => {

  const navigate = useNavigate();

  const [photo, setPhoto] = useState("");

  const [form, setForm] = useState({

    name: "",
    phone: "",
    email: "",
    gender: "Male",
    dob: "",
    address: "",

    admissionDate: new Date().toLocaleDateString("en-CA"),

    plan: "1 Month",

    fee: "",
    paid: "",

    paymentMethod: "Cash"

  });

  const plans = {

    "1 Month": 1,
    "3 Months": 3,
    "6 Months": 6,
    "12 Months": 12

  };

  // Handle Input

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm((prev) => ({

      ...prev,

      [name]: value

    }));

  };

  // Upload Photo

  const handlePhoto = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

      alert("Please select a valid image");

      return;

    }

    if (file.size > 2 * 1024 * 1024) {

      alert("Photo must be less than 2 MB");

      return;

    }

    const reader = new FileReader();

    reader.onloadend = () => {

      setPhoto(reader.result);

    };

    reader.readAsDataURL(file);

  };

  // Calculate Expiry Date

  const calculateExpiry = () => {

    if (!form.admissionDate) return "";

    const date = new Date(
      form.admissionDate + "T12:00:00"
    );

    const months = plans[form.plan];

    const originalDay = date.getDate();

    date.setDate(1);

    date.setMonth(date.getMonth() + months);

    const lastDay = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDay));

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");

  };

  // Fees Calculation

  const totalFee = Number(form.fee || 0);

  const paidAmount = Number(form.paid || 0);

  const pendingAmount = totalFee - paidAmount;

  // Submit Admission

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!photo) {

      alert("Please upload member photo");

      return;

    }

    if (!/^[0-9]{10}$/.test(form.phone)) {

      alert("Enter valid 10 digit mobile number");

      return;

    }

    if (totalFee <= 0) {

      alert("Enter valid membership fee");

      return;

    }

    if (paidAmount < 0 || paidAmount > totalFee) {

      alert("Please enter a valid paid amount");

      return;

    }

    const oldMembers = JSON.parse(

      localStorage.getItem("gymMembers") || "[]"

    );

    const memberId =

      "SG" + String(Date.now()).slice(-6);

    const newMember = {

      ...form,

      id: memberId,

      photo: photo,

      expiryDate: calculateExpiry(),

      pending: pendingAmount,

      status: "Active",

      createdAt: new Date().toISOString()

    };

    try {

      localStorage.setItem(

        "gymMembers",

        JSON.stringify([...oldMembers, newMember])

      );

      alert("Admission Successfully Completed!");

      navigate("/members");

    } catch (error) {

      alert("Storage full. Please use a smaller photo.");

    }

  };

  return (

    <div className="admission-page">

      {/* Heading */}

      <div className="admission-heading">

        <div>

          <h1>New Member Admission</h1>

          <p>Register a new member in SUPMER GYM.</p>

        </div>

        <button

          className="back-btn"

          onClick={() => navigate("/")}

        >

          <ArrowLeft size={18} />

          Back to Dashboard

        </button>

      </div>

      <form onSubmit={handleSubmit}>

        {/* Personal Information */}

        <div className="admission-card">

          <h2>

            <UserPlus size={21} />

            Personal Information

          </h2>

          {/* Photo */}

          <div className="photo-upload">

            <div className="photo-preview">

              {photo ? (

                <img src={photo} alt="Member" />

              ) : (

                <Camera size={35} />

              )}

            </div>

            <div>

              <label

                htmlFor="memberPhoto"

                className="upload-btn"

              >

                Upload Member Photo

              </label>

              <input

                type="file"

                id="memberPhoto"

                accept="image/*"

                onChange={handlePhoto}

                hidden

              />

              <p>JPG / PNG - Maximum 2 MB</p>

            </div>

          </div>

          <div className="form-grid">

            <div className="form-group">

              <label>Full Name *</label>

              <input

                type="text"

                name="name"

                value={form.name}

                onChange={handleChange}

                placeholder="Enter full name"

                required

              />

            </div>

            <div className="form-group">

              <label>Mobile Number *</label>

              <input

                type="tel"

                name="phone"

                value={form.phone}

                onChange={handleChange}

                placeholder="10 digit mobile number"

                maxLength="10"

                required

              />

            </div>

            <div className="form-group">

              <label>Email Address</label>

              <input

                type="email"

                name="email"

                value={form.email}

                onChange={handleChange}

                placeholder="Enter email"

              />

            </div>

            <div className="form-group">

              <label>Gender</label>

              <select

                name="gender"

                value={form.gender}

                onChange={handleChange}

              >

                <option>Male</option>

                <option>Female</option>

                <option>Other</option>

              </select>

            </div>

            <div className="form-group">

              <label>Date of Birth</label>

              <input

                type="date"

                name="dob"

                value={form.dob}

                onChange={handleChange}

              />

            </div>

            <div className="form-group full-width">

              <label>Address</label>

              <textarea

                name="address"

                value={form.address}

                onChange={handleChange}

                placeholder="Enter full address"

                rows="3"

              />

            </div>

          </div>

        </div>

        {/* Membership */}

        <div className="admission-card">

          <h2>

            <Calendar size={21} />

            Membership Information

          </h2>

          <div className="form-grid">

            <div className="form-group">

              <label>Admission Date *</label>

              <input

                type="date"

                name="admissionDate"

                value={form.admissionDate}

                onChange={handleChange}

                required

              />

            </div>

            <div className="form-group">

              <label>Membership Plan *</label>

              <select

                name="plan"

                value={form.plan}

                onChange={handleChange}

              >

                {Object.keys(plans).map((plan) => (

                  <option key={plan} value={plan}>

                    {plan}

                  </option>

                ))}

              </select>

            </div>

            <div className="form-group">

              <label>Membership Expiry Date</label>

              <input

                type="date"

                value={calculateExpiry()}

                readOnly

              />

            </div>

          </div>

        </div>

        {/* Payment */}

        <div className="admission-card">

          <h2>

            <IndianRupee size={21} />

            Fees & Payment Details

          </h2>

          <div className="form-grid">

            <div className="form-group">

              <label>Total Membership Fee (₹) *</label>

              <input

                type="number"

                name="fee"

                min="1"

                value={form.fee}

                onChange={handleChange}

                placeholder="Enter total fee"

                required

              />

            </div>

            <div className="form-group">

              <label>Paid Amount (₹) *</label>

              <input

                type="number"

                name="paid"

                min="0"

                value={form.paid}

                onChange={handleChange}

                placeholder="Enter paid amount"

                required

              />

            </div>

            <div className="form-group">

              <label>Pending Amount (₹)</label>

              <input

                type="number"

                value={pendingAmount}

                readOnly

              />

            </div>

            <div className="form-group">

              <label>Payment Method</label>

              <select

                name="paymentMethod"

                value={form.paymentMethod}

                onChange={handleChange}

              >

                <option>Cash</option>

                <option>UPI</option>

                <option>Card</option>

                <option>Bank Transfer</option>

              </select>

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="form-actions">

          <button

            type="button"

            className="cancel-btn"

            onClick={() => navigate("/")}

          >

            Cancel

          </button>

          <button

            type="submit"

            className="save-btn"

          >

            <Save size={19} />

            Save Admission

          </button>

        </div>

      </form>

    </div>

  );

};

export default Admissions;