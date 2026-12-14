
// // import React from "react";
// // import { Search, Bell, ChevronDown } from "lucide-react";
// // import "./Navbar.css";

// // const Navbar = () => {
// //   return (
// //     <nav className="navbar">

// //       <div className="nav-left">
// //         <h3>Gym Management System</h3>
// //       </div>

// //       <div className="nav-right">

// //         <div className="search-box">
// //           <Search size={19} />

// //           <input
// //             type="text"
// //             placeholder="Search Member (Name / Phone / ID)"
// //           />
// //         </div>

// //         <div className="notification">
// //           <Bell size={22} />
// //           <span></span>
// //         </div>

// //         <div className="admin-profile">

// //           <div className="admin-avatar">A</div>

// //           <div className="admin-info">
// //             <h4>Admin</h4>
// //             <p>Administrator</p>
// //           </div>

// //           <ChevronDown size={17} />

// //         </div>

// //       </div>

// //     </nav>
// //   );
// // };

// // export default Navbar;











// import React, { useState } from "react";
// import {
//   Search,
//   Bell,
//   ChevronDown,
//   User,
//   Settings,
//   LogOut
// } from "lucide-react";

// import "./Navbar.css";

// const Navbar = () => {
//   const [profileOpen, setProfileOpen] = useState(false);
//   const [notificationOpen, setNotificationOpen] = useState(false);

//   return (
//     <nav className="navbar">

//       {/* LEFT SECTION */}
//       <div className="nav-left">
//         <div className="nav-title">
//           <h3>Gym Management System</h3>
//           <p>Manage your fitness center</p>
//         </div>
//       </div>

//       {/* RIGHT SECTION */}
//       <div className="nav-right">

//         {/* SEARCH */}
//         <div className="search-box">
//           <Search size={19} />

//           <input
//             type="text"
//             placeholder="Search Member (Name / Phone / ID)"
//           />

//           <span className="search-shortcut">⌘ K</span>
//         </div>

//         {/* NOTIFICATIONS */}
//         <div className="notification-wrapper">

//           <button
//             className={`notification ${notificationOpen ? "active" : ""}`}
//             onClick={() => {
//               setNotificationOpen(!notificationOpen);
//               setProfileOpen(false);
//             }}
//             aria-label="Notifications"
//           >
//             <Bell size={21} />
//             <span className="notification-dot"></span>
//           </button>

//           {notificationOpen && (
//             <div className="notification-dropdown">
//               <div className="dropdown-heading">
//                 <h4>Notifications</h4>
//                 <span>Recent</span>
//               </div>

//               <div className="empty-notification">
//                 <Bell size={25} />
//                 <p>No new notifications</p>
//               </div>
//             </div>
//           )}

//         </div>

//         {/* ADMIN PROFILE */}
//         <div className="profile-wrapper">

//           <button
//             className="admin-profile"
//             onClick={() => {
//               setProfileOpen(!profileOpen);
//               setNotificationOpen(false);
//             }}
//           >

//             <div className="admin-avatar">A</div>

//             <div className="admin-info">
//               <h4>Admin</h4>
//               <p>Administrator</p>
//             </div>

//             <ChevronDown
//               size={17}
//               className={`profile-arrow ${profileOpen ? "rotate" : ""}`}
//             />

//           </button>

//           {profileOpen && (
//             <div className="profile-dropdown">

//               <div className="profile-dropdown-header">
//                 <div className="admin-avatar">A</div>
//                 <div>
//                   <h4>Admin</h4>
//                   <p>Administrator</p>
//                 </div>
//               </div>

//               <div className="dropdown-divider"></div>

//               <button className="profile-menu-item">
//                 <User size={17} />
//                 My Profile
//               </button>

//               <button className="profile-menu-item">
//                 <Settings size={17} />
//                 Settings
//               </button>

//               <button className="profile-menu-item logout">
//                 <LogOut size={17} />
//                 Logout
//               </button>

//             </div>
//           )}

//         </div>

//       </div>

//     </nav>
//   );
// };

// export default Navbar;











import React, { useState, useEffect, useRef } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  User,
  Settings,
  LogOut,
  Dumbbell
} from "lucide-react";

import "./Navbar.css";

const Navbar = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const navbarRef = useRef(null);

  // CLOSE DROPDOWNS ON OUTSIDE CLICK
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
        setNotificationOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav className="navbar" ref={navbarRef}>

      {/* LEFT */}
      <div className="nav-left">
        <div className="nav-title">
          <div className="nav-title-icon">
            <Dumbbell size={21} />
          </div>

          <div>
            <h3>Gym Management System</h3>
            <p>Manage your fitness center</p>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="nav-right">

        {/* SEARCH */}
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search Member (Name / Phone / ID)"
            aria-label="Search members"
          />

          <span className="search-shortcut">⌘ K</span>
        </div>

        {/* NOTIFICATIONS */}
        <div className="notification-wrapper">

          <button
            className={`notification ${
              notificationOpen ? "active" : ""
            }`}
            onClick={() => {
              setNotificationOpen(!notificationOpen);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notificationOpen}
          >
            <Bell size={21} />
            <span className="notification-dot"></span>
          </button>

          {notificationOpen && (
            <div className="notification-dropdown">

              <div className="dropdown-heading">
                <div>
                  <h4>Notifications</h4>
                  <p>Your latest updates</p>
                </div>

                <span>Recent</span>
              </div>

              <div className="empty-notification">
                <div className="empty-notification-icon">
                  <Bell size={24} />
                </div>

                <h4>All caught up!</h4>
                <p>No new notifications available.</p>
              </div>

            </div>
          )}

        </div>

        {/* PROFILE */}
        <div className="profile-wrapper">

          <button
            className="admin-profile"
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotificationOpen(false);
            }}
            aria-expanded={profileOpen}
          >

            <div className="admin-avatar">A</div>

            <div className="admin-info">
              <h4>Admin</h4>
              <p>Administrator</p>
            </div>

            <ChevronDown
              size={17}
              className={`profile-arrow ${
                profileOpen ? "rotate" : ""
              }`}
            />

          </button>

          {profileOpen && (
            <div className="profile-dropdown">

              <div className="profile-dropdown-header">
                <div className="admin-avatar">A</div>

                <div>
                  <h4>Admin</h4>
                  <p>Administrator</p>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button className="profile-menu-item">
                <User size={17} />
                My Profile
              </button>

              <button className="profile-menu-item">
                <Settings size={17} />
                Settings
              </button>

              <div className="dropdown-divider"></div>

              <button className="profile-menu-item logout">
                <LogOut size={17} />
                Logout
              </button>

            </div>
          )}

        </div>

      </div>

    </nav>
  );
};

export default Navbar;