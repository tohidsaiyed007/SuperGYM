import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Users,
  Eye,
  Trash2,
  UserPlus,
  X,
  Edit,
  Save,
  Camera,
  IndianRupee,
  CalendarDays,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

import "./Members.css";

const Members = () => {

  const navigate = useNavigate();

  const [members, setMembers] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const [selectedMember, setSelectedMember] = useState(null);

  const [editingMember, setEditingMember] = useState(null);

  const [editPhoto, setEditPhoto] = useState("");

  // Load Members

  useEffect(() => {

    loadMembers();

  }, []);

  const loadMembers = () => {

    const data = JSON.parse(
      localStorage.getItem("gymMembers") || "[]"
    );

    setMembers(data);

  };

  // Get Membership Status

  const getStatus = (member) => {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(
      member.expiryDate + "T00:00:00"
    );

    if (expiry < today) return "Expired";

    if (Number(member.pending) > 0) return "Pending";

    return "Active";

  };

  // Search Members

  const filteredMembers = members.filter((member) => {

    const query = search.toLowerCase();

    const matchesSearch =
      member.name.toLowerCase().includes(query) ||
      member.phone.includes(query) ||
      member.id.toLowerCase().includes(query);

    const matchesFilter =
      filter === "All" || getStatus(member) === filter;

    return matchesSearch && matchesFilter;

  });

  // Format Date

  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-IN");

  };

  // Delete Member

  const deleteMember = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );

    if (!confirmDelete) return;

    const updated = members.filter(
      (member) => member.id !== id
    );

    localStorage.setItem(
      "gymMembers",
      JSON.stringify(updated)
    );

    setMembers(updated);

    setSelectedMember(null);

    setEditingMember(null);

  };

  // Open Edit Form

  const openEdit = (member) => {

    setEditingMember({ ...member });

    setEditPhoto(member.photo);

  };

  // Handle Edit Input

  const handleEditChange = (e) => {

    const { name, value } = e.target;

    setEditingMember((prev) => ({
      ...prev,
      [name]: value
    }));

  };

  // Update Photo

  const handleEditPhoto = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be less than 2 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setEditPhoto(reader.result);
    };

    reader.readAsDataURL(file);

  };

  // Save Updated Member

  const saveEdit = (e) => {

    e.preventDefault();

    if (!editingMember.name.trim()) {
      alert("Please enter member name.");
      return;
    }

    if (!/^[0-9]{10}$/.test(editingMember.phone)) {
      alert("Enter valid 10 digit mobile number.");
      return;
    }

    const totalFee = Number(editingMember.fee || 0);

    const paid = Number(editingMember.paid || 0);

    if (totalFee <= 0 || paid < 0 || paid > totalFee) {
      alert("Please check membership fees.");
      return;
    }

    const plans = {
      "1 Month": 1,
      "3 Months": 3,
      "6 Months": 6,
      "12 Months": 12
    };

    const date = new Date(
      editingMember.admissionDate + "T12:00:00"
    );

    const originalDay = date.getDate();

    date.setDate(1);

    date.setMonth(
      date.getMonth() + plans[editingMember.plan]
    );

    const lastDay = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();

    date.setDate(Math.min(originalDay, lastDay));

    const expiryDate = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");

    const updatedMember = {

      ...editingMember,

      photo: editPhoto,

      fee: totalFee,

      paid,

      pending: totalFee - paid,

      expiryDate

    };

    const updatedMembers = members.map((member) =>

      member.id === editingMember.id
        ? updatedMember
        : member

    );

    try {

      localStorage.setItem(
        "gymMembers",
        JSON.stringify(updatedMembers)
      );

      setMembers(updatedMembers);

      setSelectedMember(updatedMember);

      setEditingMember(null);

      alert("Member Details Updated Successfully!");

    } catch (error) {

      alert("Unable to save changes. Please try a smaller photo.");

    }

  };

  const activeCount = members.filter(
    (member) => getStatus(member) === "Active"
  ).length;

  const expiredCount = members.filter(
    (member) => getStatus(member) === "Expired"
  ).length;

  const pendingCount = members.filter(
    (member) => getStatus(member) === "Pending"
  ).length;

  return (

    <div className="members-page">

      {/* Header */}

      <div className="members-header">

        <div>
          <h1>Members Management</h1>
          <p>Manage all SUPMER GYM members.</p>
        </div>

        <button
          className="add-member-btn"
          onClick={() => navigate("/admissions")}
        >
          <UserPlus size={19} />
          Add New Member
        </button>

      </div>

      {/* Statistics */}

      <div className="member-stats">

        <div className="member-stat-card">
          <Users />
          <div>
            <p>Total Members</p>
            <h2>{members.length}</h2>
          </div>
        </div>

        <div className="member-stat-card">
          <Users />
          <div>
            <p>Active Members</p>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="member-stat-card">
          <CalendarDays />
          <div>
            <p>Expired Members</p>
            <h2>{expiredCount}</h2>
          </div>
        </div>

        <div className="member-stat-card">
          <IndianRupee />
          <div>
            <p>Pending Members</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

      </div>

      {/* Search */}

      <div className="members-toolbar">

        <div className="member-search">

          <Search size={20} />

          <input
            type="text"
            placeholder="Search by Name, Phone or Member ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Members</option>
          <option value="Active">Active</option>
          <option value="Expired">Expired</option>
          <option value="Pending">Pending</option>
        </select>

      </div>

      {/* Members Table */}

      <div className="members-table-card">

        <div className="members-table-heading">

          <h2>All Members</h2>

          <span>{filteredMembers.length} Members Found</span>

        </div>

        <div className="table-responsive">

          <table className="members-table">

            <thead>
              <tr>
                <th>Member</th>
                <th>Member ID</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Admission Date</th>
                <th>Expiry Date</th>
                <th>Pending Fees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredMembers.map((member) => {

                const status = getStatus(member);

                return (

                  <tr key={member.id}>

                    <td>

                      <div className="table-member">

                        <img
                          src={member.photo}
                          alt={member.name}
                        />

                        <span>{member.name}</span>

                      </div>

                    </td>

                    <td>{member.id}</td>

                    <td>{member.phone}</td>

                    <td>{member.plan}</td>

                    <td>{formatDate(member.admissionDate)}</td>

                    <td>{formatDate(member.expiryDate)}</td>

                    <td className="pending-fee">
                      ₹{Number(member.pending).toLocaleString("en-IN")}
                    </td>

                    <td>

                      <span className={`member-status ${status.toLowerCase()}`}>
                        {status}
                      </span>

                    </td>

                    <td>

                      <div className="member-actions">

                        <button
                          className="view-action"
                          title="View Profile"
                          onClick={() => setSelectedMember(member)}
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          className="edit-action"
                          title="Edit Member"
                          onClick={() => openEdit(member)}
                        >
                          <Edit size={17} />
                        </button>

                        <button
                          className="delete-action"
                          title="Delete Member"
                          onClick={() => deleteMember(member.id)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                );

              })}

              {filteredMembers.length === 0 && (

                <tr>

                  <td colSpan="9">

                    <div className="empty-members">

                      <Users size={45} />

                      <h3>No Members Found</h3>

                      <p>Add a new member or change your search.</p>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* VIEW PROFILE MODAL */}

      {selectedMember && (

        <div className="member-modal-overlay">

          <div className="member-modal">

            <button
              className="modal-close"
              onClick={() => setSelectedMember(null)}
            >
              <X />
            </button>

            <div className="modal-profile">

              <img
                src={selectedMember.photo}
                alt={selectedMember.name}
              />

              <h2>{selectedMember.name}</h2>

              <p>{selectedMember.id}</p>

              <span className={`member-status ${getStatus(selectedMember).toLowerCase()}`}>
                {getStatus(selectedMember)}
              </span>

            </div>

            <div className="modal-details">

              <div>
                <span>Mobile Number</span>
                <strong>{selectedMember.phone}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{selectedMember.email || "-"}</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{selectedMember.gender}</strong>
              </div>

              <div>
                <span>Date of Birth</span>
                <strong>{formatDate(selectedMember.dob)}</strong>
              </div>

              <div>
                <span>Membership Plan</span>
                <strong>{selectedMember.plan}</strong>
              </div>

              <div>
                <span>Admission Date</span>
                <strong>{formatDate(selectedMember.admissionDate)}</strong>
              </div>

              <div>
                <span>Expiry Date</span>
                <strong>{formatDate(selectedMember.expiryDate)}</strong>
              </div>

              <div>
                <span>Total Fee</span>
                <strong>₹{selectedMember.fee}</strong>
              </div>

              <div>
                <span>Paid Amount</span>
                <strong>₹{selectedMember.paid}</strong>
              </div>

              <div>
                <span>Pending Amount</span>
                <strong>₹{selectedMember.pending}</strong>
              </div>

              <div className="modal-address">
                <span>Address</span>
                <strong>{selectedMember.address || "-"}</strong>
              </div>

            </div>

            <button
              className="profile-edit-btn"
              onClick={() => openEdit(selectedMember)}
            >
              <Edit size={17} />
              Edit Member
            </button>

          </div>

        </div>

      )}

      {/* EDIT MEMBER MODAL */}

      {editingMember && (

        <div className="member-modal-overlay">

          <div className="member-modal edit-modal">

            <button
              className="modal-close"
              onClick={() => setEditingMember(null)}
            >
              <X />
            </button>

            <h2>Edit Member Details</h2>

            <p className="edit-subtitle">
              Member ID: {editingMember.id}
            </p>

            <form onSubmit={saveEdit}>

              <div className="edit-photo">

                <img
                  src={editPhoto}
                  alt="Member"
                />

                <label className="edit-photo-btn">

                  <Camera size={17} />
                  Change Photo

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleEditPhoto}
                  />

                </label>

              </div>

              <div className="edit-form-grid">

                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    name="name"
                    value={editingMember.name}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Mobile Number</label>
                  <input
                    name="phone"
                    value={editingMember.phone}
                    onChange={handleEditChange}
                    maxLength="10"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={editingMember.email || ""}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="form-group">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={editingMember.gender}
                    onChange={handleEditChange}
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
                    value={editingMember.dob || ""}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="form-group">
                  <label>Membership Plan</label>
                  <select
                    name="plan"
                    value={editingMember.plan}
                    onChange={handleEditChange}
                  >
                    <option>1 Month</option>
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>12 Months</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Admission Date</label>
                  <input
                    type="date"
                    name="admissionDate"
                    value={editingMember.admissionDate}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="form-group">
                  <label>Total Fee</label>
                  <input
                    type="number"
                    name="fee"
                    min="1"
                    value={editingMember.fee}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Paid Amount</label>
                  <input
                    type="number"
                    name="paid"
                    min="0"
                    value={editingMember.paid}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Address</label>
                  <textarea
                    name="address"
                    value={editingMember.address || ""}
                    onChange={handleEditChange}
                    rows="2"
                  />
                </div>

              </div>

              <div className="edit-form-actions">

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setEditingMember(null)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-btn"
                >
                  <Save size={17} />
                  Update Member
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>

  );

};

export default Members;