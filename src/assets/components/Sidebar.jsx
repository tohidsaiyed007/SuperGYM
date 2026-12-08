
// import React from "react";
// import { NavLink } from "react-router-dom";

// import {
//   LayoutDashboard,
//   Users,
//   UserPlus,
//   CreditCard,
//   Wallet,
//   CalendarCheck,
//   Dumbbell,
//   ChartNoAxesCombined,
//   Settings,
//   Layers,
//   LogOut
// } from "lucide-react";

// const Sidebar = ({ onNavigate }) => {

//   const menuItems = [
//     { name: "Dashboard", icon: LayoutDashboard, path: "/" },
//     { name: "Members", icon: Users, path: "/members" },
//     { name: "Admissions", icon: UserPlus, path: "/admissions" },
//     { name: "Membership Plans", icon: Layers, path: "/membership-plans" },
//     { name: "Payments", icon: CreditCard, path: "/payments" },
//     { name: "Attendance", icon: CalendarCheck, path: "/attendance" },
//     { name: "Expenses", icon: Wallet, path: "/expenses" },
//     { name: "Trainers", icon: Dumbbell, path: "/trainers" },
//     { name: "Reports", icon: ChartNoAxesCombined, path: "/reports" },
//     { name: "Settings", icon: Settings, path: "/settings" }
//   ];

//   return (
//     <aside className="sidebar">

//       {/* Brand */}
//       <div className="brand">

//         <div className="brand-icon">
//           <Dumbbell size={38} />
//         </div>

//         <h2>
//           SUPMER <span>GYM</span>
//         </h2>

//         <p>FITNESS MANAGEMENT</p>

//       </div>

//       {/* Menu */}
//       <div className="menu">

//         {menuItems.map((item) => {

//           const Icon = item.icon;

//           return (
//             <NavLink
//               to={item.path}
//               key={item.name}
//               end={item.path === "/"}
//               onClick={onNavigate}
//               className={({ isActive }) =>
//                 `menu-item ${isActive ? "active" : ""}`
//               }
//             >

//               <Icon size={21} />

//               <span>{item.name}</span>

//             </NavLink>
//           );

//         })}

//       </div>

//       {/* Bottom */}
//       <div className="sidebar-bottom">

//         <LogOut size={20} />

//         <span>Logout</span>

//       </div>

//     </aside>
//   );
// };

// export default Sidebar;










import React from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CreditCard,
  Wallet,
  CalendarCheck,
  Dumbbell,
  Layers,
  LogOut
} from "lucide-react";

import "./Sidebar.css";

const Sidebar = ({ onNavigate }) => {

  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/"
    },
    {
      name: "Members",
      icon: Users,
      path: "/members"
    },
    {
      name: "Admissions",
      icon: UserPlus,
      path: "/admissions"
    },
    {
      name: "Membership Plans",
      icon: Layers,
      path: "/membership-plans"
    },
    {
      name: "Payments",
      icon: CreditCard,
      path: "/payments"
    },
    {
      name: "Attendance",
      icon: CalendarCheck,
      path: "/attendance"
    },
    {
      name: "Expenses",
      icon: Wallet,
      path: "/expenses"
    }
  ];

  return (
    <aside className="sidebar">

      {/* BRAND LOGO */}

      <div className="brand">

        <div className="brand-icon">
          <Dumbbell size={36} strokeWidth={2.2} />
        </div>

        <h2>
          SUPMER <span>GYM</span>
        </h2>

        <p>FITNESS MANAGEMENT</p>

      </div>


      {/* SIDEBAR MENU */}

      <div className="menu">

        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                `menu-item ${isActive ? "active" : ""}`
              }
            >

              <Icon size={21} strokeWidth={2} />

              <span>{item.name}</span>

            </NavLink>

          );

        })}

      </div>


      {/* SIDEBAR FOOTER */}

      <div className="sidebar-footer">

        <div className="sidebar-bottom">

          <LogOut size={20} />

          <span>Logout</span>

        </div>

        <p className="sidebar-version">
          SUPMER GYM © 2026
        </p>

      </div>

    </aside>
  );
};

export default Sidebar;