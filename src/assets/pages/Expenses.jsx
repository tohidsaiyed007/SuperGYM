import React, { useEffect, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Plus,
  Search,
  Trash2,
  X,
  Save,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

import "./Expenses.css";

const Expenses = () => {

  const [expenses, setExpenses] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [form, setForm] = useState({

    title: "",
    category: "Electricity Bill",
    amount: "",
    date: new Date().toLocaleDateString("en-CA"),
    paymentMethod: "Cash",
    note: ""

  });

  // Load Expenses

  useEffect(() => {

    const saved = JSON.parse(
      localStorage.getItem("gymExpenses") || "[]"
    );

    setExpenses(saved);

  }, []);

  // Save Expenses

  const saveExpenses = (data) => {

    try {

      localStorage.setItem(
        "gymExpenses",
        JSON.stringify(data)
      );

      setExpenses(data);

    } catch (error) {

      alert("Unable to save expense.");

    }

  };

  const today = new Date().toLocaleDateString("en-CA");

  const currentMonth = today.slice(0, 7);

  // Income From Payments

  const members = JSON.parse(
    localStorage.getItem("gymMembers") || "[]"
  );

  const income = members.flatMap(member => {

    if (Array.isArray(member.paymentHistory)) {

      return member.paymentHistory.map(payment => ({
        ...payment,
        memberName: member.name
      }));

    }

    return [];

  });

  const totalIncome = income.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const monthlyIncome = income
    .filter(item => item.date?.startsWith(currentMonth))
    .reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

  const todayIncome = income
    .filter(item => item.date === today)
    .reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

  // Expense Calculation

  const totalExpenses = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const monthlyExpenses = expenses
    .filter(item => item.date?.startsWith(currentMonth))
    .reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

  const todayExpenses = expenses
    .filter(item => item.date === today)
    .reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

  const profit = totalIncome - totalExpenses;

  const monthlyProfit = monthlyIncome - monthlyExpenses;

  // Add Expense

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const amount = Number(form.amount);

    if (amount <= 0) {

      alert("Please enter a valid amount.");

      return;

    }

    if (form.date > today) {

      alert("Future expense dates are not allowed.");

      return;

    }

    const newExpense = {

      id: "EXP" + Date.now(),

      ...form,

      amount,

      createdAt: new Date().toISOString()

    };

    const updated = [newExpense, ...expenses];

    saveExpenses(updated);

    setShowModal(false);

    setForm({

      title: "",
      category: "Electricity Bill",
      amount: "",
      date: today,
      paymentMethod: "Cash",
      note: ""

    });

    alert("Expense Successfully Added!");

  };

  // Delete Expense

  const deleteExpense = (id) => {

    if (!window.confirm("Delete this expense?")) return;

    const updated = expenses.filter(
      item => item.id !== id
    );

    saveExpenses(updated);

  };

  // Search and Filter

  const filteredExpenses = expenses.filter(item => {

    const query = search.toLowerCase();

    const matchesSearch =
      item.title.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    const matchesFilter =
      filter === "All" || item.category === filter;

    return matchesSearch && matchesFilter;

  });

  // Date Format

  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-IN");

  };

  return (

    <div className="expenses-page">

      {/* Header */}

      <div className="expenses-header">

        <div>

          <h1>Income & Expenses</h1>

          <p>Manage your SUPMER GYM financial records.</p>

        </div>

        <button
          className="add-expense-btn"
          onClick={() => setShowModal(true)}
        >

          <Plus size={19} />

          Add Expense

        </button>

      </div>

      {/* Financial Cards */}

      <div className="financial-grid">

        <div className="financial-card">

          <div className="financial-icon income-icon">
            <TrendingUp />
          </div>

          <p>Total Income</p>

          <h2>
            ₹{totalIncome.toLocaleString("en-IN")}
          </h2>

          <span>All-time collection</span>

        </div>

        <div className="financial-card">

          <div className="financial-icon expense-icon">
            <TrendingDown />
          </div>

          <p>Total Expenses</p>

          <h2>
            ₹{totalExpenses.toLocaleString("en-IN")}
          </h2>

          <span>All-time expenses</span>

        </div>

        <div className="financial-card">

          <div className="financial-icon profit-icon">
            <Wallet />
          </div>

          <p>Net Profit</p>

          <h2 className={profit < 0 ? "loss-text" : ""}>
            ₹{profit.toLocaleString("en-IN")}
          </h2>

          <span>Income - Expenses</span>

        </div>

        <div className="financial-card">

          <div className="financial-icon monthly-icon">
            <IndianRupee />
          </div>

          <p>Monthly Profit</p>

          <h2 className={monthlyProfit < 0 ? "loss-text" : ""}>
            ₹{monthlyProfit.toLocaleString("en-IN")}
          </h2>

          <span>Current month</span>

        </div>

      </div>

      {/* Monthly Overview */}

      <div className="monthly-overview">

        <div className="overview-heading">

          <h2>Financial Overview</h2>

          <span>
            {new Date().toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric"
            })}
          </span>

        </div>

        <div className="overview-grid">

          <div className="overview-box">

            <div className="overview-title">

              <ArrowUpRight />

              <span>Today's Income</span>

            </div>

            <h2>
              ₹{todayIncome.toLocaleString("en-IN")}
            </h2>

          </div>

          <div className="overview-box">

            <div className="overview-title">

              <ArrowDownRight />

              <span>Today's Expenses</span>

            </div>

            <h2>
              ₹{todayExpenses.toLocaleString("en-IN")}
            </h2>

          </div>

          <div className="overview-box">

            <div className="overview-title">

              <CalendarDays />

              <span>Monthly Income</span>

            </div>

            <h2>
              ₹{monthlyIncome.toLocaleString("en-IN")}
            </h2>

          </div>

          <div className="overview-box">

            <div className="overview-title">

              <Wallet />

              <span>Monthly Expenses</span>

            </div>

            <h2>
              ₹{monthlyExpenses.toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

      </div>

      {/* Expense History */}

      <div className="expense-history">

        <div className="expense-history-heading">

          <div>

            <h2>Expense History</h2>

            <p>All recorded gym expenses.</p>

          </div>

          <span>{filteredExpenses.length} Records</span>

        </div>

        <div className="expense-toolbar">

          <div className="expense-search">

            <Search size={19} />

            <input
              placeholder="Search expense..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

          </div>

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >

            <option value="All">All Categories</option>

            <option>Electricity Bill</option>

            <option>Gym Rent</option>

            <option>Trainer Salary</option>

            <option>Staff Salary</option>

            <option>Equipment</option>

            <option>Maintenance</option>

            <option>Cleaning</option>

            <option>Other</option>

          </select>

        </div>

        <div className="expense-table-wrapper">

          <table className="expense-table">

            <thead>

              <tr>

                <th>Expense ID</th>

                <th>Expense Name</th>

                <th>Category</th>

                <th>Date</th>

                <th>Payment Method</th>

                <th>Amount</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredExpenses.map(item => (

                <tr key={item.id}>

                  <td>{item.id}</td>

                  <td>{item.title}</td>

                  <td>

                    <span className="expense-category">
                      {item.category}
                    </span>

                  </td>

                  <td>{formatDate(item.date)}</td>

                  <td>{item.paymentMethod}</td>

                  <td className="expense-amount">
                    ₹{Number(item.amount).toLocaleString("en-IN")}
                  </td>

                  <td>

                    <button
                      className="delete-expense"
                      onClick={() => deleteExpense(item.id)}
                    >

                      <Trash2 size={17} />

                    </button>

                  </td>

                </tr>

              ))}

              {filteredExpenses.length === 0 && (

                <tr>

                  <td colSpan="7" className="empty-expense">

                    No Expense Records Found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Add Expense Modal */}

      {showModal && (

        <div className="expense-modal-overlay">

          <div className="expense-modal">

            <button
              className="expense-close"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2>Add New Expense</h2>

            <p>Enter gym expense details.</p>

            <form onSubmit={handleSubmit}>

              <div className="expense-form-group">

                <label>Expense Name *</label>

                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Example: Electricity Bill"
                  required
                />

              </div>

              <div className="expense-form-group">

                <label>Category *</label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >

                  <option>Electricity Bill</option>

                  <option>Gym Rent</option>

                  <option>Trainer Salary</option>

                  <option>Staff Salary</option>

                  <option>Equipment</option>

                  <option>Maintenance</option>

                  <option>Cleaning</option>

                  <option>Other</option>

                </select>

              </div>

              <div className="expense-form-group">

                <label>Amount (₹) *</label>

                <input
                  type="number"
                  name="amount"
                  min="1"
                  value={form.amount}
                  onChange={handleChange}
                  placeholder="Enter amount"
                  required
                />

              </div>

              <div className="expense-form-group">

                <label>Expense Date *</label>

                <input
                  type="date"
                  name="date"
                  max={today}
                  value={form.date}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="expense-form-group">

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

              <div className="expense-form-group">

                <label>Note</label>

                <textarea
                  name="note"
                  value={form.note}
                  onChange={handleChange}
                  placeholder="Optional description"
                />

              </div>

              <button
                type="submit"
                className="save-expense-btn"
              >

                <Save size={18} />

                Save Expense

              </button>

            </form>

          </div>

        </div>

      )}

    </div>

  );

};

export default Expenses;