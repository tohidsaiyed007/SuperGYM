import React, { useEffect, useState } from "react";
import {
  Plus, Search, Edit, Trash2, X, CalendarDays,
  IndianRupee, CheckCircle, XCircle, Tag
} from "lucide-react";
import "./MembershipPlans.css";

const STORAGE_KEY = "gymMembershipPlans";

const defaultPlans = [
  {
    id: 1,
    name: "1 Month",
    duration: 1,
    price: 0,
    discount: 0,
    benefits: ["Gym Access"],
    status: "Active",
  },
  {
    id: 2,
    name: "3 Months",
    duration: 3,
    price: 0,
    discount: 0,
    benefits: ["Gym Access", "Fitness Assessment"],
    status: "Active",
  },
  {
    id: 3,
    name: "6 Months",
    duration: 6,
    price: 0,
    discount: 0,
    benefits: ["Gym Access", "Fitness Assessment"],
    status: "Active",
  },
  {
    id: 4,
    name: "12 Months",
    duration: 12,
    price: 0,
    discount: 0,
    benefits: ["Gym Access", "Fitness Assessment"],
    status: "Active",
  },
  {
    id: 5,
    name: "Personal Training",
    duration: 1,
    price: 0,
    discount: 0,
    benefits: ["Personal Trainer"],
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  duration: "",
  price: "",
  discount: 0,
  benefits: "",
  status: "Active",
};

export default function MembershipPlans() {
  const [plans, setPlans] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setPlans(JSON.parse(saved));
    } else {
      setPlans(defaultPlans);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPlans));
    }
  }, []);

  const savePlans = (updatedPlans) => {
    setPlans(updatedPlans);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
  };

  const openAddForm = () => {
    setEditId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (plan) => {
    setEditId(plan.id);
    setForm({
      name: plan.name,
      duration: plan.duration,
      price: plan.price,
      discount: plan.discount,
      benefits: plan.benefits.join(", "),
      status: plan.status,
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const price = Number(form.price);
    const duration = Number(form.duration);
    const discount = Number(form.discount);

    if (!form.name.trim() || price < 0 || !Number.isFinite(price)) {
      alert("Please enter a valid plan name and price.");
      return;
    }

    if (!Number.isInteger(duration) || duration < 1) {
      alert("Duration must be at least 1 month.");
      return;
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      alert("Discount must be between 0 and 100.");
      return;
    }

    const planData = {
      id: editId || Date.now(),
      name: form.name.trim(),
      duration,
      price,
      discount,
      benefits: form.benefits
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      status: form.status,
    };

    let updatedPlans;

    if (editId) {
      updatedPlans = plans.map((plan) =>
        plan.id === editId ? planData : plan
      );
    } else {
      updatedPlans = [...plans, planData];
    }

    savePlans(updatedPlans);
    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const deletePlan = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this membership plan?"
    );

    if (!confirmDelete) return;

    savePlans(plans.filter((plan) => plan.id !== id));
  };

  const toggleStatus = (id) => {
    const updatedPlans = plans.map((plan) =>
      plan.id === id
        ? {
            ...plan,
            status: plan.status === "Active" ? "Inactive" : "Active",
          }
        : plan
    );

    savePlans(updatedPlans);
  };

  const filteredPlans = plans.filter((plan) =>
    plan.name.toLowerCase().includes(search.toLowerCase())
  );

  const activePlans = plans.filter(
    (plan) => plan.status === "Active"
  ).length;

  return (
    <div className="plans-page">
      <div className="plans-header">
        <div>
          <h1>Membership Plans</h1>
          <p>Manage your gym membership packages</p>
        </div>

        <button className="plan-add-btn" onClick={openAddForm}>
          <Plus size={19} /> Add New Plan
        </button>
      </div>

      <div className="plans-stats">
        <div className="plan-stat-card">
          <div className="plan-stat-icon"><Tag /></div>
          <div>
            <h3>{plans.length}</h3>
            <p>Total Plans</p>
          </div>
        </div>

        <div className="plan-stat-card">
          <div className="plan-stat-icon"><CheckCircle /></div>
          <div>
            <h3>{activePlans}</h3>
            <p>Active Plans</p>
          </div>
        </div>

        <div className="plan-stat-card">
          <div className="plan-stat-icon"><XCircle /></div>
          <div>
            <h3>{plans.length - activePlans}</h3>
            <p>Inactive Plans</p>
          </div>
        </div>
      </div>

      <div className="plans-toolbar">
        <div className="plans-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search membership plans..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="plans-grid">
        {filteredPlans.map((plan) => {
          const discountedPrice =
            plan.price - (plan.price * plan.discount) / 100;

          return (
            <div className="membership-card" key={plan.id}>
              <div className="membership-card-top">
                <span className="membership-label">MEMBERSHIP</span>

                <span
                  className={`plan-status ${
                    plan.status === "Active" ? "active" : "inactive"
                  }`}
                >
                  {plan.status}
                </span>
              </div>

              <h2>{plan.name}</h2>

              <div className="plan-price">
                <IndianRupee size={23} />
                <strong>{discountedPrice.toLocaleString("en-IN")}</strong>
                {plan.discount > 0 && (
                  <del>₹{plan.price.toLocaleString("en-IN")}</del>
                )}
              </div>

              {plan.discount > 0 && (
                <span className="plan-discount">
                  {plan.discount}% Discount
                </span>
              )}

              <div className="plan-duration">
                <CalendarDays size={17} />
                {plan.duration} Month{plan.duration > 1 ? "s" : ""}
              </div>

              <div className="plan-benefits">
                <h4>Plan Benefits</h4>

                {plan.benefits.length > 0 ? (
                  plan.benefits.map((benefit, index) => (
                    <p key={index}>
                      <CheckCircle size={15} />
                      {benefit}
                    </p>
                  ))
                ) : (
                  <p>No benefits added</p>
                )}
              </div>

              <div className="plan-actions">
                <button onClick={() => openEditForm(plan)}>
                  <Edit size={16} /> Edit
                </button>

                <button onClick={() => toggleStatus(plan.id)}>
                  {plan.status === "Active" ? "Deactivate" : "Activate"}
                </button>

                <button
                  className="delete-plan-btn"
                  onClick={() => deletePlan(plan.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}

        {filteredPlans.length === 0 && (
          <div className="plans-empty">
            No membership plans found.
          </div>
        )}
      </div>

      {showForm && (
        <div className="plan-modal-overlay">
          <div className="plan-modal">
            <div className="plan-modal-header">
              <div>
                <h2>{editId ? "Edit Membership Plan" : "Add New Plan"}</h2>
                <p>Enter membership plan details</p>
              </div>

              <button
                className="plan-close-btn"
                onClick={() => setShowForm(false)}
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Plan Name</label>
              <input
                type="text"
                placeholder="Example: 1 Month"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <div className="plan-form-row">
                <div>
                  <label>Duration (Months)</label>
                  <input
                    type="number"
                    min="1"
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <label>Discount (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={form.discount}
                onChange={(e) =>
                  setForm({ ...form, discount: e.target.value })
                }
              />

              <label>Benefits</label>
              <textarea
                placeholder="Gym Access, Cardio, Personal Trainer"
                value={form.benefits}
                onChange={(e) =>
                  setForm({ ...form, benefits: e.target.value })
                }
              />

              <label>Plan Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

              <div className="plan-modal-actions">
                <button
                  type="button"
                  className="plan-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="plan-save-btn">
                  {editId ? "Update Plan" : "Save Plan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}