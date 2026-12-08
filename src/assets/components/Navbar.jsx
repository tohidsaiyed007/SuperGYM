
import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="nav-left">
        <h3>Gym Management System</h3>
      </div>

      <div className="nav-right">

        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search Member (Name / Phone / ID)"
          />
        </div>

        <div className="notification">
          <Bell size={22} />
          <span></span>
        </div>

        <div className="admin-profile">

          <div className="admin-avatar">A</div>

          <div className="admin-info">
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>

          <ChevronDown size={17} />

        </div>

      </div>

    </nav>
  );
};

export default Navbar;
