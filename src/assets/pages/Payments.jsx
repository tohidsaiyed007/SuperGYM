import React, { useEffect, useState } from "react";
import {
  Search,
  IndianRupee,
  Wallet,
  Clock,
  CreditCard,
  Plus,
  X,
  Save,
  Receipt,
  Eye
} from "lucide-react";

import "./Payments.css";

const Payments = () => {

  const [members, setMembers] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);

  const [selectedMember, setSelectedMember] = useState(null);

  const [historyMember, setHistoryMember] = useState(null);

  const [payment, setPayment] = useState({
    memberId: "",
    amount: "",
    method: "Cash",
    date: new Date().toLocaleDateString("en-CA"),
    note: ""
  });

  // Load Members and Payment History

  useEffect(() => {

    let data = JSON.parse(
      localStorage.getItem("gymMembers") || "[]"
    );

    let changed = false;

    data = data.map(member => {

      if (!Array.isArray(member.paymentHistory)) {

        changed = true;

        const initialPaid = Number(member.paid || 0);

        return {
          ...member,

          paymentHistory: initialPaid > 0 ? [{
            id: "PAY-" + member.id,
            amount: initialPaid,
            method: member.paymentMethod || "Cash",
            date: member.admissionDate,
            note: "Initial Admission Payment"
          }] : []
        };

      }

      return member;

    });

    if (changed) {
      localStorage.setItem("gymMembers", JSON.stringify(data));
    }

    setMembers(data);

  }, []);

  // Today's Date

  const today = new Date().toLocaleDateString("en-CA");

  const month = today.slice(0, 7);

  // All Payments

  const allPayments = members.flatMap(member =>

    (member.paymentHistory || []).map(payment => ({
      ...payment,
      memberName: member.name,
      memberId: member.id,
      phone: member.phone
    }))

  );

  // Collection

  const totalCollection = allPayments.reduce(
    (sum, item) => sum + Number(item.amount || 0), 0
  );

  const todayCollection = allPayments
    .filter(item => item.date === today)
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const monthlyCollection = allPayments
    .filter(item => item.date?.startsWith(month))
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const pendingCollection = members.reduce(
    (sum, member) => sum + Number(member.pending || 0), 0
  );

  // Search and Filter

  const filteredPayments = allPayments.filter(item => {

    const query = search.toLowerCase();

    const matchesSearch =
      item.memberName.toLowerCase().includes(query) ||
      item.memberId.toLowerCase().includes(query) ||
      item.phone.includes(query);

    let matchesFilter = true;

    if (filter === "Today") {
      matchesFilter = item.date === today;
    }

    if (filter === "This Month") {
      matchesFilter = item.date?.startsWith(month);
    }

    if (filter === "Cash") {
      matchesFilter = item.method === "Cash";
    }

    if (filter === "UPI") {
      matchesFilter = item.method === "UPI";
    }

    if (filter === "Card") {
      matchesFilter = item.method === "Card";
    }

    return matchesSearch && matchesFilter;

  });

  // Open Payment Modal

  const openPayment = (member = null) => {

    setSelectedMember(member);

    setPayment({
      memberId: member?.id || "",
      amount: "",
      method: "Cash",
      date: today,
      note: ""
    });

    setShowModal(true);

  };

  // Payment Input

  const handleChange = (e) => {

    setPayment({
      ...payment,
      [e.target.name]: e.target.value
    });

  };

  // Save Payment

  const handleSubmit = (e) => {

    e.preventDefault();

    const member = members.find(
      item => item.id === payment.memberId
    );

    if (!member) {
      alert("Please select a member.");
      return;
    }

    const amount = Number(payment.amount);

    const pending = Number(member.pending || 0);

    if (amount <= 0) {
      alert("Enter a valid payment amount.");
      return;
    }

    if (amount > pending) {
      alert("Payment cannot be greater than pending fees.");
      return;
    }

    if (payment.date > today) {
      alert("Future payment dates are not allowed.");
      return;
    }

    const newPayment = {

      id: "PAY" + Date.now(),

      amount,

      method: payment.method,

      date: payment.date,

      note: payment.note

    };

    const updatedMembers = members.map(item => {

      if (item.id !== member.id) return item;

      const updatedPaid =
        Number(item.paid || 0) + amount;

      const updatedPending =
        Number(item.fee || 0) - updatedPaid;

      return {

        ...item,

        paid: updatedPaid,

        pending: updatedPending,

        paymentHistory: [
          ...(item.paymentHistory || []),
          newPayment
        ]

      };

    });

    try {

      localStorage.setItem(
        "gymMembers",
        JSON.stringify(updatedMembers)
      );

      setMembers(updatedMembers);

      setShowModal(false);

      alert("Payment Successfully Recorded!");

    } catch (error) {

      alert("Unable to save payment.");

    }

  };

  // Date Format

  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-IN");

  };

  // Receipt Print

  const printReceipt = (item) => {

    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
      alert("Please allow pop-ups to print receipt.");
      return;
    }

    const escapeHTML = (value) =>
      String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    receiptWindow.document.write(`

      <html>

      <head>

        <title>SUPMER GYM Receipt</title>

        <style>

          body {
            font-family: Arial;
            padding: 30px;
            color: #111;
          }

          .receipt {
            max-width: 500px;
            margin: auto;
            border: 2px solid #222;
            padding: 25px;
          }

          h1 {
            text-align: center;
          }

          h1 span {
            color: #d5a500;
          }

          .line {
            border-top: 1px dashed #888;
            margin: 20px 0;
          }

          .row {
            display: flex;
            justify-content: space-between;
            margin: 15px 0;
          }

          .total {
            font-size: 22px;
            font-weight: bold;
          }

          button {
            padding: 12px 25px;
            background: #ffc400;
            border: none;
            cursor: pointer;
          }

          @media print {
            button {
              display: none;
            }
          }

        </style>

      </head>

      <body>

        <div class="receipt">

          <h1>SUPMER <span>GYM</span></h1>

          <p style="text-align:center">PAYMENT RECEIPT</p>

          <div class="line"></div>

          <div class="row">
            <span>Receipt ID</span>
            <b>${escapeHTML(item.id)}</b>
          </div>

          <div class="row">
            <span>Member Name</span>
            <b>${escapeHTML(item.memberName)}</b>
          </div>

          <div class="row">
            <span>Member ID</span>
            <b>${escapeHTML(item.memberId)}</b>
          </div>

          <div class="row">
            <span>Phone</span>
            <b>${escapeHTML(item.phone)}</b>
          </div>

          <div class="row">
            <span>Payment Date</span>
            <b>${escapeHTML(formatDate(item.date))}</b>
          </div>

          <div class="row">
            <span>Payment Method</span>
            <b>${escapeHTML(item.method)}</b>
          </div>

          <div class="line"></div>

          <div class="row total">
            <span>Amount Paid</span>
            <span>₹${Number(item.amount).toLocaleString("en-IN")}</span>
          </div>

          <div class="line"></div>

          <p style="text-align:center">
            Thank You For Joining SUPMER GYM!
          </p>

          <button onclick="window.print()">Print Receipt</button>

        </div>

      </body>

      </html>

    `);

    receiptWindow.document.close();

  };

  return (

    <div className="payments-page">

      {/* Heading */}

      <div className="payments-heading">

        <div>
          <h1>Payments Management</h1>
          <p>Manage all gym fees and transactions.</p>
        </div>

        <button
          className="collect-btn"
          onClick={() => openPayment()}
        >
          <Plus size={19} />
          Collect Payment
        </button>

      </div>

      {/* Statistics */}

      <div className="payment-stats">

        <div className="payment-stat-card">

          <IndianRupee />

          <div>
            <p>Total Collection</p>
            <h2>₹{totalCollection.toLocaleString("en-IN")}</h2>
          </div>

        </div>

        <div className="payment-stat-card">

          <Wallet />

          <div>
            <p>Today's Collection</p>
            <h2>₹{todayCollection.toLocaleString("en-IN")}</h2>
          </div>

        </div>

        <div className="payment-stat-card">

          <CreditCard />

          <div>
            <p>Monthly Collection</p>
            <h2>₹{monthlyCollection.toLocaleString("en-IN")}</h2>
          </div>

        </div>

        <div className="payment-stat-card">

          <Clock />

          <div>
            <p>Pending Fees</p>
            <h2>₹{pendingCollection.toLocaleString("en-IN")}</h2>
          </div>

        </div>

      </div>

      {/* Pending Members */}

      <div className="pending-members-card">

        <div className="payment-section-heading">
          <h2>Pending Fees Members</h2>
        </div>

        <div className="pending-member-list">

          {members.filter(member =>
            Number(member.pending) > 0
          ).map(member => (

            <div className="pending-member-row" key={member.id}>

              <div className="pending-member-info">

                <img src={member.photo} alt={member.name} />

                <div>
                  <h4>{member.name}</h4>
                  <p>{member.id} | {member.phone}</p>
                </div>

              </div>

              <div className="pending-member-amount">
                ₹{Number(member.pending).toLocaleString("en-IN")}
              </div>

              <button
                className="small-collect-btn"
                onClick={() => openPayment(member)}
              >
                Collect
              </button>

            </div>

          ))}

          {members.filter(member =>
            Number(member.pending) > 0
          ).length === 0 && (

            <p className="no-pending">
              No Pending Fees
            </p>

          )}

        </div>

      </div>

      {/* Transaction History */}

      <div className="payment-history-card">

        <div className="payment-section-heading">
          <h2>Payment Transactions</h2>
          <span>{filteredPayments.length} Records</span>
        </div>

        <div className="payment-toolbar">

          <div className="payment-search">

            <Search size={19} />

            <input
              placeholder="Search Member Name / ID / Phone"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >

            <option>All</option>
            <option>Today</option>
            <option>This Month</option>
            <option>Cash</option>
            <option>UPI</option>
            <option>Card</option>

          </select>

        </div>

        <div className="payment-table-wrapper">

          <table className="payment-table">

            <thead>

              <tr>
                <th>Receipt ID</th>
                <th>Member Name</th>
                <th>Member ID</th>
                <th>Date</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Receipt</th>
              </tr>

            </thead>

            <tbody>

              {filteredPayments.map(item => (

                <tr key={item.id}>

                  <td>{item.id}</td>

                  <td>{item.memberName}</td>

                  <td>{item.memberId}</td>

                  <td>{formatDate(item.date)}</td>

                  <td>
                    <span className="payment-method">
                      {item.method}
                    </span>
                  </td>

                  <td className="payment-amount">
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>

                  <td>

                    <button
                      className="receipt-btn"
                      onClick={() => printReceipt(item)}
                    >
                      <Receipt size={16} />
                      Print
                    </button>

                  </td>

                </tr>

              ))}

              {filteredPayments.length === 0 && (

                <tr>
                  <td colSpan="7" className="no-pending">
                    No Payment Records Found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Payment Modal */}

      {showModal && (

        <div className="payment-modal-overlay">

          <div className="payment-modal">

            <button
              className="payment-close"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2>Collect New Payment</h2>

            <p>Record a member's payment.</p>

            <form onSubmit={handleSubmit}>

              <div className="payment-form-group">

                <label>Select Member *</label>

                <select
                  name="memberId"
                  value={payment.memberId}
                  onChange={e => {

                    handleChange(e);

                    setSelectedMember(
                      members.find(member =>
                        member.id === e.target.value
                      )
                    );

                  }}
                  required
                >

                  <option value="">Select Member</option>

                  {members.map(member => (

                    <option
                      key={member.id}
                      value={member.id}
                    >
                      {member.name} - {member.id}
                    </option>

                  ))}

                </select>

              </div>

              {payment.memberId && (

                <div className="selected-member-info">

                  <p>
                    Member: <b>{selectedMember?.name}</b>
                  </p>

                  <p>
                    Pending Fees:
                    <b> ₹{Number(selectedMember?.pending || 0).toLocaleString("en-IN")}</b>
                  </p>

                </div>

              )}

              <div className="payment-form-group">

                <label>Payment Amount (₹) *</label>

                <input
                  type="number"
                  name="amount"
                  min="1"
                  max={selectedMember?.pending || undefined}
                  value={payment.amount}
                  onChange={handleChange}
                  placeholder="Enter payment amount"
                  required
                />

              </div>

              <div className="payment-form-group">

                <label>Payment Date *</label>

                <input
                  type="date"
                  name="date"
                  max={today}
                  value={payment.date}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="payment-form-group">

                <label>Payment Method</label>

                <select
                  name="method"
                  value={payment.method}
                  onChange={handleChange}
                >
                  <option>Cash</option>
                  <option>UPI</option>
                  <option>Card</option>
                  <option>Bank Transfer</option>
                </select>

              </div>

              <div className="payment-form-group">

                <label>Payment Note</label>

                <textarea
                  name="note"
                  value={payment.note}
                  onChange={handleChange}
                  placeholder="Optional note"
                />

              </div>

              <button
                type="submit"
                className="save-payment-btn"
              >
                <Save size={18} />
                Save Payment
              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

};

export default Payments;