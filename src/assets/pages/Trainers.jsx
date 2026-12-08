import React, { useEffect, useState } from "react";

import {
  Users,
  UserPlus,
  Search,
  Edit,
  Trash2,
  X,
  Save,
  Camera,
  Phone,
  Mail,
  IndianRupee,
  Dumbbell,
  CalendarDays,
  Eye
} from "lucide-react";

import "./Trainers.css";

const Trainers = () => {

  const [trainers, setTrainers] = useState([]);

  const [members, setMembers] = useState([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [viewTrainer, setViewTrainer] = useState(null);

  const [editingId, setEditingId] = useState(null);

  const [photo, setPhoto] = useState("");

  const [form, setForm] = useState({

    name: "",
    phone: "",
    email: "",
    gender: "Male",
    specialization: "Weight Training",
    salary: "",
    joiningDate: new Date().toLocaleDateString("en-CA"),
    experience: "",
    assignedMembers: [],
    status: "Active"

  });

  // Load Data

  useEffect(() => {

    const savedTrainers = JSON.parse(
      localStorage.getItem("gymTrainers") || "[]"
    );

    const savedMembers = JSON.parse(
      localStorage.getItem("gymMembers") || "[]"
    );

    setTrainers(savedTrainers);

    setMembers(savedMembers);

  }, []);

  // Save Data

  const saveTrainers = (data) => {

    try {

      localStorage.setItem(
        "gymTrainers",
        JSON.stringify(data)
      );

      setTrainers(data);

    } catch (error) {

      alert("Unable to save trainer data.");

    }

  };

  // Input Change

  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));

  };

  // Photo Upload

  const handlePhoto = (e) => {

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

      setPhoto(reader.result);

    };

    reader.readAsDataURL(file);

  };

  // Open Add Form

  const openAddModal = () => {

    setEditingId(null);

    setPhoto("");

    setForm({

      name: "",
      phone: "",
      email: "",
      gender: "Male",
      specialization: "Weight Training",
      salary: "",
      joiningDate: new Date().toLocaleDateString("en-CA"),
      experience: "",
      assignedMembers: [],
      status: "Active"

    });

    setShowModal(true);

  };

  // Open Edit Form

  const openEditModal = (trainer) => {

    setEditingId(trainer.id);

    setPhoto(trainer.photo);

    setForm({

      ...trainer,

      assignedMembers: trainer.assignedMembers || []

    });

    setViewTrainer(null);

    setShowModal(true);

  };

  // Assigned Members

  const handleAssignedMembers = (e) => {

    const selected = Array.from(
      e.target.selectedOptions,
      option => option.value
    );

    setForm(prev => ({
      ...prev,
      assignedMembers: selected
    }));

  };

  // Save Trainer

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {

      alert("Enter valid 10 digit mobile number.");

      return;

    }

    if (Number(form.salary) <= 0) {

      alert("Enter valid monthly salary.");

      return;

    }

    if (!photo) {

      alert("Please upload trainer photo.");

      return;

    }

    const trainerData = {

      ...form,

      id: editingId || "TR" + Date.now(),

      photo,

      salary: Number(form.salary),

      updatedAt: new Date().toISOString()

    };

    let updated;

    if (editingId) {

      updated = trainers.map(item =>

        item.id === editingId ? trainerData : item

      );

    } else {

      updated = [trainerData, ...trainers];

    }

    saveTrainers(updated);

    setShowModal(false);

    alert(
      editingId
        ? "Trainer Updated Successfully!"
        : "Trainer Added Successfully!"
    );

  };

  // Delete Trainer

  const deleteTrainer = (id) => {

    if (!window.confirm("Are you sure you want to delete this trainer?")) {
      return;
    }

    const updated = trainers.filter(
      item => item.id !== id
    );

    saveTrainers(updated);

    setViewTrainer(null);

  };

  // Search

  const filteredTrainers = trainers.filter(trainer => {

    const query = search.toLowerCase();

    return (

      trainer.name.toLowerCase().includes(query) ||

      trainer.phone.includes(query) ||

      trainer.id.toLowerCase().includes(query)

    );

  });

  const activeTrainers = trainers.filter(
    item => item.status === "Active"
  ).length;

  const totalSalary = trainers.reduce(
    (sum, item) => sum + Number(item.salary || 0),
    0
  );

  const formatDate = (date) => {

    if (!date) return "-";

    return new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-IN");

  };

  return (

    <div className="trainers-page">

      {/* Header */}

      <div className="trainers-header">

        <div>

          <h1>Trainers Management</h1>

          <p>Manage your SUPMER GYM trainers.</p>

        </div>

        <button
          className="add-trainer-btn"
          onClick={openAddModal}
        >

          <UserPlus size={19} />

          Add New Trainer

        </button>

      </div>

      {/* Statistics */}

      <div className="trainer-stats">

        <div className="trainer-stat-card">

          <Users />

          <div>

            <p>Total Trainers</p>

            <h2>{trainers.length}</h2>

          </div>

        </div>

        <div className="trainer-stat-card">

          <Dumbbell />

          <div>

            <p>Active Trainers</p>

            <h2>{activeTrainers}</h2>

          </div>

        </div>

        <div className="trainer-stat-card">

          <IndianRupee />

          <div>

            <p>Monthly Salary</p>

            <h2>₹{totalSalary.toLocaleString("en-IN")}</h2>

          </div>

        </div>

        <div className="trainer-stat-card">

          <Users />

          <div>

            <p>Assigned Members</p>

            <h2>
              {new Set(
                trainers.flatMap(item => item.assignedMembers || [])
              ).size}
            </h2>

          </div>

        </div>

      </div>

      {/* Search */}

      <div className="trainer-toolbar">

        <div className="trainer-search">

          <Search size={20} />

          <input

            placeholder="Search trainer by name, phone or ID..."

            value={search}

            onChange={e => setSearch(e.target.value)}

          />

        </div>

      </div>

      {/* Trainer Cards */}

      <div className="trainer-grid">

        {filteredTrainers.map(trainer => (

          <div className="trainer-card" key={trainer.id}>

            <div className="trainer-card-top">

              <img
                src={trainer.photo}
                alt={trainer.name}
              />

              <span className={`trainer-status ${trainer.status.toLowerCase()}`}>
                {trainer.status}
              </span>

            </div>

            <div className="trainer-info">

              <h2>{trainer.name}</h2>

              <p className="trainer-specialization">
                {trainer.specialization}
              </p>

              <div className="trainer-detail">

                <Phone size={15} />

                <span>{trainer.phone}</span>

              </div>

              <div className="trainer-detail">

                <Mail size={15} />

                <span>{trainer.email || "-"}</span>

              </div>

              <div className="trainer-detail">

                <IndianRupee size={15} />

                <span>
                  ₹{Number(trainer.salary).toLocaleString("en-IN")} / Month
                </span>

              </div>

              <div className="trainer-detail">

                <Users size={15} />

                <span>
                  {(trainer.assignedMembers || []).length} Assigned Members
                </span>

              </div>

              <div className="trainer-card-actions">

                <button
                  className="trainer-view-btn"
                  onClick={() => setViewTrainer(trainer)}
                >

                  <Eye size={16} />

                  View

                </button>

                <button
                  className="trainer-edit-btn"
                  onClick={() => openEditModal(trainer)}
                >

                  <Edit size={16} />

                  Edit

                </button>

                <button
                  className="trainer-delete-btn"
                  onClick={() => deleteTrainer(trainer.id)}
                >

                  <Trash2 size={16} />

                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      {filteredTrainers.length === 0 && (

        <div className="trainer-empty">

          <Dumbbell size={45} />

          <h3>No Trainers Found</h3>

          <p>Add your first gym trainer.</p>

        </div>

      )}

      {/* ADD / EDIT MODAL */}

      {showModal && (

        <div className="trainer-modal-overlay">

          <div className="trainer-modal">

            <button
              className="trainer-close"
              onClick={() => setShowModal(false)}
            >
              <X />
            </button>

            <h2>
              {editingId ? "Edit Trainer" : "Add New Trainer"}
            </h2>

            <p>Enter trainer information.</p>

            <form onSubmit={handleSubmit}>

              <div className="trainer-photo-upload">

                <div className="trainer-photo-preview">

                  {photo ? (

                    <img src={photo} alt="Trainer" />

                  ) : (

                    <Camera size={35} />

                  )}

                </div>

                <label className="trainer-upload-btn">

                  Upload Trainer Photo

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handlePhoto}
                  />

                </label>

              </div>

              <div className="trainer-form-grid">

                <div className="trainer-form-group">

                  <label>Full Name *</label>

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Trainer name"
                    required
                  />

                </div>

                <div className="trainer-form-group">

                  <label>Phone Number *</label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength="10"
                    placeholder="Mobile number"
                    required
                  />

                </div>

                <div className="trainer-form-group">

                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email address"
                  />

                </div>

                <div className="trainer-form-group">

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

                <div className="trainer-form-group">

                  <label>Specialization</label>

                  <select
                    name="specialization"
                    value={form.specialization}
                    onChange={handleChange}
                  >

                    <option>Weight Training</option>

                    <option>Cardio</option>

                    <option>Yoga</option>

                    <option>CrossFit</option>

                    <option>Personal Training</option>

                    <option>Strength Training</option>

                    <option>Fitness Coach</option>

                  </select>

                </div>

                <div className="trainer-form-group">

                  <label>Monthly Salary (₹) *</label>

                  <input
                    type="number"
                    name="salary"
                    min="1"
                    value={form.salary}
                    onChange={handleChange}
                    placeholder="Enter salary"
                    required
                  />

                </div>

                <div className="trainer-form-group">

                  <label>Joining Date</label>

                  <input
                    type="date"
                    name="joiningDate"
                    value={form.joiningDate}
                    onChange={handleChange}
                  />

                </div>

                <div className="trainer-form-group">

                  <label>Experience (Years)</label>

                  <input
                    type="number"
                    name="experience"
                    min="0"
                    value={form.experience}
                    onChange={handleChange}
                    placeholder="Experience"
                  />

                </div>

                <div className="trainer-form-group full-trainer-width">

                  <label>Assign Members</label>

                  <select
                    multiple
                    value={form.assignedMembers}
                    onChange={handleAssignedMembers}
                    className="assigned-member-select"
                  >

                    {members.map(member => (

                      <option
                        key={member.id}
                        value={member.id}
                      >

                        {member.name} - {member.id}

                      </option>

                    ))}

                  </select>

                  <small>
                    Hold Ctrl to select multiple members.
                  </small>

                </div>

                <div className="trainer-form-group">

                  <label>Trainer Status</label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >

                    <option>Active</option>

                    <option>Inactive</option>

                  </select>

                </div>

              </div>

              <div className="trainer-form-actions">

                <button
                  type="button"
                  className="trainer-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="trainer-save-btn"
                >

                  <Save size={17} />

                  {editingId ? "Update Trainer" : "Save Trainer"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* VIEW TRAINER */}

      {viewTrainer && (

        <div className="trainer-modal-overlay">

          <div className="trainer-modal trainer-profile-modal">

            <button
              className="trainer-close"
              onClick={() => setViewTrainer(null)}
            >
              <X />
            </button>

            <div className="trainer-profile-header">

              <img
                src={viewTrainer.photo}
                alt={viewTrainer.name}
              />

              <h2>{viewTrainer.name}</h2>

              <p>{viewTrainer.id}</p>

              <span className={`trainer-status ${viewTrainer.status.toLowerCase()}`}>
                {viewTrainer.status}
              </span>

            </div>

            <div className="trainer-profile-details">

              <div>
                <span>Phone</span>
                <strong>{viewTrainer.phone}</strong>
              </div>

              <div>
                <span>Email</span>
                <strong>{viewTrainer.email || "-"}</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{viewTrainer.gender}</strong>
              </div>

              <div>
                <span>Specialization</span>
                <strong>{viewTrainer.specialization}</strong>
              </div>

              <div>
                <span>Monthly Salary</span>
                <strong>₹{Number(viewTrainer.salary).toLocaleString("en-IN")}</strong>
              </div>

              <div>
                <span>Joining Date</span>
                <strong>{formatDate(viewTrainer.joiningDate)}</strong>
              </div>

              <div>
                <span>Experience</span>
                <strong>{viewTrainer.experience || 0} Years</strong>
              </div>

              <div>
                <span>Assigned Members</span>
                <strong>{(viewTrainer.assignedMembers || []).length}</strong>
              </div>

            </div>

            <div className="assigned-member-list">

              <h3>Assigned Members</h3>

              {(viewTrainer.assignedMembers || []).map(id => {

                const member = members.find(
                  item => item.id === id
                );

                return (

                  <div key={id}>

                    {member?.photo && (
                      <img src={member.photo} alt="" />
                    )}

                    <span>
                      {member?.name || id}
                    </span>

                  </div>

                );

              })}

              {(viewTrainer.assignedMembers || []).length === 0 && (
                <p>No members assigned.</p>
              )}

            </div>

            <button
              className="trainer-profile-edit"
              onClick={() => openEditModal(viewTrainer)}
            >

              <Edit size={17} />

              Edit Trainer

            </button>

          </div>

        </div>

      )}

    </div>

  );

};

export default Trainers;