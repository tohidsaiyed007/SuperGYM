
// // import React, { useState } from "react";
// // import Sidebar from "./Sidebar";
// // import Navbar from "./Navbar";
// // import { Menu, X } from "lucide-react";
// // import "./Layout.css";

// // const Layout = ({ children }) => {
// //   const [sidebarOpen, setSidebarOpen] = useState(false);

// //   const closeSidebar = () => {
// //     setSidebarOpen(false);
// //   };

// //   return (
// //     <div className="app-layout">

// //       {/* Mobile Menu Button */}
// //       <button
// //         className="mobile-menu-btn"
// //         onClick={() => setSidebarOpen(!sidebarOpen)}
// //       >
// //         {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
// //       </button>

// //       {/* Overlay */}
// //       {sidebarOpen && (
// //         <div
// //           className="sidebar-overlay"
// //           onClick={closeSidebar}
// //         />
// //       )}

// //       {/* Sidebar */}
// //       <div className={`sidebar-wrapper ${sidebarOpen ? "open" : ""}`}>
// //         <Sidebar onNavigate={closeSidebar} />
// //       </div>

// //       {/* Main Section */}
// //       <div className="main-section">

// //         <Navbar />

// //         <main className="main-content">
// //           {children}
// //         </main>

// //       </div>

// //     </div>
// //   );
// // };

// // export default Layout;











// import React, { useState, useEffect } from "react";
// import Sidebar from "./Sidebar";
// import Navbar from "./Navbar";
// import { Menu, X } from "lucide-react";
// import "./Layout.css";

// const Layout = ({ children }) => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   const closeSidebar = () => {
//     setSidebarOpen(false);
//   };

//   const toggleSidebar = () => {
//     setSidebarOpen((prev) => !prev);
//   };

//   // Close sidebar on Escape key
//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === "Escape") {
//         closeSidebar();
//       }
//     };

//     window.addEventListener("keydown", handleEscape);

//     return () => {
//       window.removeEventListener("keydown", handleEscape);
//     };
//   }, []);

//   // Prevent background scrolling when mobile sidebar is open
//   useEffect(() => {
//     document.body.style.overflow = sidebarOpen ? "hidden" : "";

//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [sidebarOpen]);

//   return (
//     <div className="app-layout">

//       {/* Mobile Menu Button */}
//       <button
//         className={`mobile-menu-btn ${sidebarOpen ? "active" : ""}`}
//         onClick={toggleSidebar}
//         aria-label={sidebarOpen ? "Close menu" : "Open menu"}
//         aria-expanded={sidebarOpen}
//       >
//         {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
//       </button>

//       {/* Mobile Overlay */}
//       <div
//         className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
//         onClick={closeSidebar}
//         aria-hidden="true"
//       />

//       {/* Sidebar */}
//       <aside
//         className={`sidebar-wrapper ${sidebarOpen ? "open" : ""}`}
//       >
//         <Sidebar onNavigate={closeSidebar} />
//       </aside>

//       {/* Main Section */}
//       <div className="main-section">

//         <Navbar />

//         <main className="main-content">
//           <div key={window.location.pathname} className="page-transition">
//             {children}
//           </div>
//         </main>

//       </div>

//     </div>
//   );
// };

// export default Layout;

















import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import { Menu, X } from "lucide-react";

import "./Layout.css";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const location = useLocation();

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  // CLOSE SIDEBAR ON ESCAPE
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // CLOSE SIDEBAR AFTER NAVIGATION
  useEffect(() => {
    closeSidebar();
  }, [location.pathname]);

  // PREVENT BACKGROUND SCROLL
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="app-layout">

      {/* MOBILE MENU BUTTON */}
      <button
        className={`mobile-menu-btn ${
          sidebarOpen ? "active" : ""
        }`}
        onClick={toggleSidebar}
        aria-label={sidebarOpen ? "Close menu" : "Open menu"}
        aria-expanded={sidebarOpen}
      >
        {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {/* MOBILE OVERLAY */}
      <div
        className={`sidebar-overlay ${
          sidebarOpen ? "show" : ""
        }`}
        onClick={closeSidebar}
        aria-hidden="true"
      />

      {/* SIDEBAR */}
      <aside
        className={`sidebar-wrapper ${
          sidebarOpen ? "open" : ""
        }`}
      >
        <Sidebar onNavigate={closeSidebar} />
      </aside>

      {/* MAIN SECTION */}
      <div className="main-section">

        <Navbar />

        <main className="main-content">
          <div
            key={location.pathname}
            className="page-transition"
          >
            {children}
          </div>
        </main>

      </div>

    </div>
  );
};

export default Layout;