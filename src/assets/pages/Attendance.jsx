import React, { useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  UserX,
  Clock,
  Search,
  CalendarDays,
  LogIn,
  LogOut,
  Check,
  X
} from "lucide-react";

import "./Attendance.css";

const Attendance = () => {

  const [members, setMembers] = useState([]);

  const [records, setRecords] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const today = new Date().toLocaleDateString("en-CA");

  // Load Data

  useEffect(() => {

    const savedMembers = JSON.parse(
      localStorage.getItem("gymMembers") || "[]"
    );

    const savedAttendance = JSON.parse(
      localStorage.getItem("gymAttendance") || "[]"
    );

    setMembers(savedMembers);

    setRecords(savedAttendance);

  }, []);

  // Save Records

  const saveRecords = (data) => {

    localStorage.setItem(
      "gymAttendance",
      JSON.stringify(data)
    );

    setRecords(data);

  };

  // Get Today's Record

  const getRecord = (memberId) => {

    return records.find(
      item =>
        item.memberId === memberId &&
        item.date === selectedDate
    );

  };

  // Mark Present

  const markPresent = (member) => {

    if (selectedDate > today) {

      alert("Future attendance cannot be marked.");

      return;

    }

    if (getRecord(member.id)) {

      alert("Attendance already marked.");

      return;

    }

    const now = new Date();

    const time = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    const newRecord = {

      id: "ATT" + Date.now(),

      memberId: member.id,

      memberName: member.name,

      phone: member.phone,

      photo: member.photo,

      date: selectedDate,

      status: "Present",

      checkIn: time,

      checkOut: ""

    };

    saveRecords([newRecord, ...records]);

  };

  // Mark Absent

  const markAbsent = (member) => {

    if (selectedDate > today) {

      alert("Future attendance cannot be marked.");

      return;

    }

    if (getRecord(member.id)) {

      alert("Attendance already marked.");

      return;

    }

    const newRecord = {

      id: "ATT" + Date.now(),

      memberId: member.id,

      memberName: member.name,

      phone: member.phone,

      photo: member.photo,

      date: selectedDate,

      status: "Absent",

      checkIn: "",

      checkOut: ""

    };

    saveRecords([newRecord, ...records]);

  };

  // Check Out

  const markCheckout = (memberId) => {

    const now = new Date();

    const time = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    const updated = records.map(item => {

      if (
        item.memberId === memberId &&
        item.date === selectedDate
      ) {

        return {
          ...item,
          checkOut: time
        };

      }

      return item;

    });

    saveRecords(updated);

  };

  // Filter Members

  const filteredMembers = members.filter(member => {

    const query = search.toLowerCase();

    return (

      member.name.toLowerCase().includes(query) ||

      member.phone.includes(query) ||

      member.id.toLowerCase().includes(query)

    );

  });

  // Today's Records

  const todayRecords = records.filter(
    item => item.date === selectedDate
  );

  const presentCount = todayRecords.filter(
    item => item.status === "Present"
  ).length;

  const absentCount = todayRecords.filter(
    item => item.status === "Absent"
  ).length;

  const pendingCount = Math.max(
    members.length - todayRecords.length,
    0
  );

  // Format Date

  const formatDate = (date) => {

    return new Date(
      date + "T00:00:00"
    ).toLocaleDateString("en-IN");

  };

  return (

    <div className="attendance-page">

      {/* Heading */}

      <div className="attendance-header">

        <div>

          <h1>Attendance Management</h1>

          <p>Track daily gym member attendance.</p>

        </div>

        <div className="attendance-date">

          <CalendarDays size={19} />

          <input
            type="date"
            value={selectedDate}
            max={today}
            onChange={e => setSelectedDate(e.target.value)}
          />

        </div>

      </div>

      {/* Statistics */}

      <div className="attendance-stats">

        <div className="attendance-stat-card">

          <Users />

          <div>

            <p>Total Members</p>

            <h2>{members.length}</h2>

          </div>

        </div>

        <div className="attendance-stat-card">

          <UserCheck />

          <div>

            <p>Present Today</p>

            <h2>{presentCount}</h2>

          </div>

        </div>

        <div className="attendance-stat-card">

          <UserX />

          <div>

            <p>Absent Today</p>

            <h2>{absentCount}</h2>

          </div>

        </div>

        <div className="attendance-stat-card">

          <Clock />

          <div>

            <p>Not Marked</p>

            <h2>{pendingCount}</h2>

          </div>

        </div>

      </div>

      {/* Attendance List */}

      <div className="attendance-card">

        <div className="attendance-card-heading">

          <div>

            <h2>Member Attendance</h2>

            <p>{formatDate(selectedDate)}</p>

          </div>

          <span>
            {todayRecords.length} Records
          </span>

        </div>

        {/* Search */}

        <div className="attendance-search">

          <Search size={20} />

          <input

            type="text"

            placeholder="Search member by name, phone or ID..."

            value={search}

            onChange={e => setSearch(e.target.value)}

          />

        </div>

        {/* Table */}

        <div className="attendance-table-wrapper">

          <table className="attendance-table">

            <thead>

              <tr>

                <th>Member</th>

                <th>Member ID</th>

                <th>Phone</th>

                <th>Check In</th>

                <th>Check Out</th>

                <th>Status</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {filteredMembers.map(member => {

                const record = getRecord(member.id);

                return (

                  <tr key={member.id}>

                    <td>

                      <div className="attendance-member">

                        <img
                          src={member.photo}
                          alt={member.name}
                        />

                        <span>{member.name}</span>

                      </div>

                    </td>

                    <td>{member.id}</td>

                    <td>{member.phone}</td>

                    <td>
                      {record?.checkIn || "-"}
                    </td>

                    <td>
                      {record?.checkOut || "-"}
                    </td>

                    <td>

                      {!record && (

                        <span className="attendance-status not-marked">
                          Not Marked
                        </span>

                      )}

                      {record?.status === "Present" && (

                        <span className="attendance-status present">
                          Present
                        </span>

                      )}

                      {record?.status === "Absent" && (

                        <span className="attendance-status absent">
                          Absent
                        </span>

                      )}

                    </td>

                    <td>

                      {!record && (

                        <div className="attendance-actions">

                          <button

                            className="present-btn"

                            title="Mark Present"

                            onClick={() => markPresent(member)}

                          >

                            <Check size={17} />

                          </button>

                          <button

                            className="absent-btn"

                            title="Mark Absent"

                            onClick={() => markAbsent(member)}

                          >

                            <X size={17} />

                          </button>

                        </div>

                      )}

                      {record?.status === "Present" && (

                        <button

                          className="checkout-btn"

                          disabled={Boolean(record.checkOut)}

                          onClick={() => markCheckout(member.id)}

                        >

                          <LogOut size={15} />

                          {record.checkOut ? "Checked Out" : "Check Out"}

                        </button>

                      )}

                      {record?.status === "Absent" && (

                        <span className="action-done">
                          Completed
                        </span>

                      )}

                    </td>

                  </tr>

                );

              })}

              {filteredMembers.length === 0 && (

                <tr>

                  <td colSpan="7">

                    <div className="attendance-empty">

                      <Users size={40} />

                      <h3>No Members Found</h3>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

      {/* Attendance History */}

      <div className="attendance-history">

        <div className="attendance-card-heading">

          <div>

            <h2>Attendance History</h2>

            <p>Attendance records for selected date.</p>

          </div>

        </div>

        {todayRecords.length === 0 ? (

          <div className="attendance-empty">

            <CalendarDays size={35} />

            <p>No attendance records available.</p>

          </div>

        ) : (

          todayRecords.map(record => (

            <div className="history-row" key={record.id}>

              <div className="attendance-member">

                <img
                  src={record.photo}
                  alt={record.memberName}
                />

                <div>

                  <h4>{record.memberName}</h4>

                  <p>{record.memberId}</p>

                </div>

              </div>

              <div>

                <span className={`attendance-status ${record.status.toLowerCase()}`}>
                  {record.status}
                </span>

              </div>

              <div className="history-time">

                <span>
                  In: {record.checkIn || "-"}
                </span>

                <span>
                  Out: {record.checkOut || "-"}
                </span>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );

};

export default Attendance;