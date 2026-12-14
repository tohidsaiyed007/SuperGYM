// // // // import React from "react";

// // // // import {
// // // //   Users,
// // // //   UserPlus,
// // // //   CreditCard,
// // // //   Wallet,
// // // //   TrendingUp,
// // // //   CalendarDays
// // // // } from "lucide-react";

// // // // const Dashboard = () => {

// // // //   const stats = [
// // // //     {
// // // //       title: "Total Members",
// // // //       value: "248",
// // // //       icon: Users,
// // // //       color: "white",
// // // //       note: "+12% this month"
// // // //     },
// // // //     {
// // // //       title: "New Admissions",
// // // //       value: "18",
// // // //       icon: UserPlus,
// // // //       color: "yellow",
// // // //       note: "This month"
// // // //     },
// // // //     {
// // // //       title: "Monthly Collection",
// // // //       value: "₹1,86,000",
// // // //       icon: CreditCard,
// // // //       color: "white",
// // // //       note: "Fees collected"
// // // //     },
// // // //     {
// // // //       title: "Total Expenses",
// // // //       value: "₹52,000",
// // // //       icon: Wallet,
// // // //       color: "yellow",
// // // //       note: "This month"
// // // //     },
// // // //   ];

// // // //   const admissions = [
// // // //     { name: "Amaan Khan", id: "SG001254", date: "03 Dec 2026" },
// // // //     { name: "Faizal Saiyed", id: "SG001233", date: "02 Dec 2026" },
// // // //     { name: "Rohit Sharma", id: "SG001252", date: "01 Dec 2026" },
// // // //   ];

// // // //   const expiring = [
// // // //     { name: "Imran Ali", days: "3 Days" },
// // // //     { name: "Vikas Yadav", days: "5 Days" },
// // // //     { name: "Arjun Meena", days: "7 Days" },
// // // //   ];

// // // //   const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// // // //   const values = [45, 58, 68, 60, 72, 80, 92];

// // // //   return (
// // // //     <div className="dashboard">

// // // //       <div className="page-heading">

// // // //         <div>
// // // //           <h1>Welcome Back, Admin 👋</h1>
// // // //           <p>Here's your gym overview for today.</p>
// // // //         </div>

// // // //         <div className="date-box">
// // // //           <CalendarDays size={19} />
// // // //           <span>03 December 2026</span>
// // // //         </div>

// // // //       </div>

// // // //       {/* Statistics */}

// // // //       <div className="stats-grid">

// // // //         {stats.map((item, index) => {
// // // //           const Icon = item.icon;

// // // //           return (
// // // //             <div className={`stat-card ${item.color}`} key={index}>

// // // //               <Icon size={27} />

// // // //               <h3>{item.title}</h3>

// // // //               <h2>{item.value}</h2>

// // // //               <p>{item.note}</p>

// // // //             </div>
// // // //           );
// // // //         })}

// // // //       </div>

// // // //       {/* Charts */}

// // // //       <div className="middle-grid">

// // // //         <div className="panel collection-panel">

// // // //           <div className="panel-heading">
// // // //             <h2>Monthly Collection</h2>
// // // //             <select>
// // // //               <option>Last 7 Months</option>
// // // //               <option>Last 12 Months</option>
// // // //             </select>
// // // //           </div>

// // // //           <div className="chart">

// // // //             {values.map((value, index) => (
// // // //               <div className="chart-column" key={index}>

// // // //                 <div
// // // //                   className="chart-bar"
// // // //                   style={{ height: `${value}%` }}
// // // //                 ></div>

// // // //                 <span>{months[index]}</span>

// // // //               </div>
// // // //             ))}

// // // //           </div>

// // // //         </div>

// // // //         <div className="panel membership-panel">

// // // //           <h2>Membership Status</h2>

// // // //           <div className="membership-content">

// // // //             <div className="donut">
// // // //               <div className="donut-inner">
// // // //                 <h2>248</h2>
// // // //                 <p>Members</p>
// // // //               </div>
// // // //             </div>

// // // //             <div className="membership-info">

// // // //               <p><span className="dot yellow-dot"></span> Active <b>204</b></p>

// // // //               <p><span className="dot black-dot"></span> Expired <b>28</b></p>

// // // //               <p><span className="dot grey-dot"></span> Pending <b>16</b></p>

// // // //             </div>

// // // //           </div>

// // // //         </div>

// // // //       </div>

// // // //       {/* Recent Records */}

// // // //       <div className="bottom-grid">

// // // //         <div className="panel">

// // // //           <div className="panel-heading">
// // // //             <h2>Recent Admissions</h2>
// // // //             <button>View All →</button>
// // // //           </div>

// // // //           {admissions.map((member, index) => (

// // // //             <div className="record-row" key={index}>

// // // //               <div className="member-avatar">
// // // //                 {member.name.charAt(0)}
// // // //               </div>

// // // //               <div className="record-info">
// // // //                 <h4>{member.name}</h4>
// // // //                 <p>{member.id} | {member.date}</p>
// // // //               </div>

// // // //               <span className="status-active">Active</span>

// // // //             </div>

// // // //           ))}

// // // //         </div>

// // // //         <div className="panel">

// // // //           <div className="panel-heading">
// // // //             <h2>Membership Expiring Soon</h2>
// // // //             <button>View All →</button>
// // // //           </div>

// // // //           {expiring.map((member, index) => (

// // // //             <div className="record-row" key={index}>

// // // //               <div className="member-avatar">
// // // //                 {member.name.charAt(0)}
// // // //               </div>

// // // //               <div className="record-info">
// // // //                 <h4>{member.name}</h4>
// // // //                 <p>Membership Expiring</p>
// // // //               </div>

// // // //               <span className="status-expired">
// // // //                 {member.days}
// // // //               </span>

// // // //             </div>

// // // //           ))}

// // // //         </div>

// // // //       </div>

// // // //     </div>
// // // //   );
// // // // };

// // // // export default Dashboard;






















// // // import React, { useEffect, useState } from "react";

// // // import {
// // //   Users,
// // //   UserPlus,
// // //   CreditCard,
// // //   Wallet,
// // //   CalendarDays
// // // } from "lucide-react";

// // // const Dashboard = () => {
// // //   const [members, setMembers] = useState([]);
// // //   const [expenses, setExpenses] = useState([]);

// // //   // Load Real Data
// // //   useEffect(() => {
// // //     const loadDashboardData = () => {
// // //       try {
// // //         const savedMembers = JSON.parse(
// // //           localStorage.getItem("gymMembers") || "[]"
// // //         );

// // //         const savedExpenses = JSON.parse(
// // //           localStorage.getItem("gymExpenses") || "[]"
// // //         );

// // //         setMembers(Array.isArray(savedMembers) ? savedMembers : []);
// // //         setExpenses(Array.isArray(savedExpenses) ? savedExpenses : []);
// // //       } catch (error) {
// // //         console.error("Dashboard Data Error:", error);
// // //       }
// // //     };

// // //     loadDashboardData();

// // //     window.addEventListener("storage", loadDashboardData);

// // //     return () => {
// // //       window.removeEventListener("storage", loadDashboardData);
// // //     };
// // //   }, []);

// // //   // Date Helpers
// // //   const today = new Date();

// // //   const getDate = (dateValue) => {
// // //     if (!dateValue) return null;

// // //     const date = new Date(dateValue);

// // //     return Number.isNaN(date.getTime()) ? null : date;
// // //   };

// // //   const formatDate = (dateValue) => {
// // //     const date = getDate(dateValue);

// // //     if (!date) return "-";

// // //     return date.toLocaleDateString("en-IN", {
// // //       day: "2-digit",
// // //       month: "short",
// // //       year: "numeric"
// // //     });
// // //   };

// // //   const isSameMonth = (dateValue) => {
// // //     const date = getDate(dateValue);

// // //     return (
// // //       date &&
// // //       date.getMonth() === today.getMonth() &&
// // //       date.getFullYear() === today.getFullYear()
// // //     );
// // //   };

// // //   // Membership Status
// // //   const getMembershipStatus = (member) => {
// // //     const expiry = getDate(member.expiryDate);

// // //     if (Number(member.pending || 0) > 0) {
// // //       return "Pending";
// // //     }

// // //     if (!expiry) {
// // //       return "Unknown";
// // //     }

// // //     return expiry < today ? "Expired" : "Active";
// // //   };

// // //   // Payment History
// // //   const allPayments = members.flatMap((member) => {
// // //     return (member.paymentHistory || []).map((payment) => ({
// // //       ...payment,
// // //       memberName: member.name
// // //     }));
// // //   });

// // //   const monthlyPayments = allPayments.filter((payment) =>
// // //     isSameMonth(payment.date)
// // //   );

// // //   const monthlyCollection = monthlyPayments.reduce(
// // //     (total, payment) => total + Number(payment.amount || 0),
// // //     0
// // //   );

// // //   // Expenses
// // //   const monthlyExpenses = expenses
// // //     .filter((expense) => isSameMonth(expense.date))
// // //     .reduce(
// // //       (total, expense) => total + Number(expense.amount || 0),
// // //       0
// // //     );

// // //   // Members Statistics
// // //   const totalMembers = members.length;

// // //   const newAdmissions = members.filter((member) =>
// // //     isSameMonth(member.admissionDate)
// // //   ).length;

// // //   const activeMembers = members.filter(
// // //     (member) => getMembershipStatus(member) === "Active"
// // //   ).length;

// // //   const expiredMembers = members.filter(
// // //     (member) => getMembershipStatus(member) === "Expired"
// // //   ).length;

// // //   const pendingMembers = members.filter(
// // //     (member) => getMembershipStatus(member) === "Pending"
// // //   ).length;

// // //   // Recent Admissions
// // //   const recentAdmissions = [...members]
// // //     .sort((a, b) => {
// // //       return (
// // //         (getDate(b.admissionDate)?.getTime() || 0) -
// // //         (getDate(a.admissionDate)?.getTime() || 0)
// // //       );
// // //     })
// // //     .slice(0, 3);

// // //   // Membership Expiring Within 7 Days
// // //   const expiringMembers = members
// // //     .filter((member) => {
// // //       const expiry = getDate(member.expiryDate);

// // //       if (!expiry) return false;

// // //       const difference = Math.ceil(
// // //         (expiry - today) / (1000 * 60 * 60 * 24)
// // //       );

// // //       return difference >= 0 && difference <= 7;
// // //     })
// // //     .sort((a, b) => {
// // //       return getDate(a.expiryDate) - getDate(b.expiryDate);
// // //     })
// // //     .slice(0, 3);

// // //   // Last 7 Months Collection
// // //   const chartData = [];

// // //   for (let i = 6; i >= 0; i--) {
// // //     const monthDate = new Date(
// // //       today.getFullYear(),
// // //       today.getMonth() - i,
// // //       1
// // //     );

// // //     const monthPayments = allPayments.filter((payment) => {
// // //       const date = getDate(payment.date);

// // //       return (
// // //         date &&
// // //         date.getMonth() === monthDate.getMonth() &&
// // //         date.getFullYear() === monthDate.getFullYear()
// // //       );
// // //     });

// // //     const total = monthPayments.reduce(
// // //       (sum, payment) => sum + Number(payment.amount || 0),
// // //       0
// // //     );

// // //     chartData.push({
// // //       month: monthDate.toLocaleDateString("en-IN", {
// // //         month: "short"
// // //       }),
// // //       amount: total
// // //     });
// // //   }

// // //   const maxCollection = Math.max(
// // //     ...chartData.map((item) => item.amount),
// // //     1
// // //   );

// // //   // Statistics Cards
// // //   const stats = [
// // //     {
// // //       title: "Total Members",
// // //       value: totalMembers,
// // //       icon: Users,
// // //       color: "white",
// // //       note: "Registered Members"
// // //     },
// // //     {
// // //       title: "New Admissions",
// // //       value: newAdmissions,
// // //       icon: UserPlus,
// // //       color: "yellow",
// // //       note: "This month"
// // //     },
// // //     {
// // //       title: "Monthly Collection",
// // //       value: `₹${monthlyCollection.toLocaleString("en-IN")}`,
// // //       icon: CreditCard,
// // //       color: "white",
// // //       note: "Actual payments received"
// // //     },
// // //     {
// // //       title: "Total Expenses",
// // //       value: `₹${monthlyExpenses.toLocaleString("en-IN")}`,
// // //       icon: Wallet,
// // //       color: "yellow",
// // //       note: "This month"
// // //     }
// // //   ];

// // //   return (
// // //     <div className="dashboard">

// // //       {/* Page Heading */}

// // //       <div className="page-heading">

// // //         <div>
// // //           <h1>Welcome Back, Admin 👋</h1>
// // //           <p>Here's your gym overview for today.</p>
// // //         </div>

// // //         <div className="date-box">
// // //           <CalendarDays size={19} />
// // //           <span>
// // //             {today.toLocaleDateString("en-IN", {
// // //               day: "2-digit",
// // //               month: "long",
// // //               year: "numeric"
// // //             })}
// // //           </span>
// // //         </div>

// // //       </div>

// // //       {/* Statistics */}

// // //       <div className="stats-grid">

// // //         {stats.map((item, index) => {
// // //           const Icon = item.icon;

// // //           return (
// // //             <div
// // //               className={`stat-card ${item.color}`}
// // //               key={index}
// // //             >
// // //               <Icon size={27} />

// // //               <h3>{item.title}</h3>

// // //               <h2>{item.value}</h2>

// // //               <p>{item.note}</p>
// // //             </div>
// // //           );
// // //         })}

// // //       </div>

// // //       {/* Charts */}

// // //       <div className="middle-grid">

// // //         {/* Monthly Collection */}

// // //         <div className="panel collection-panel">

// // //           <div className="panel-heading">
// // //             <h2>Monthly Collection</h2>

// // //             <span>Last 7 Months</span>
// // //           </div>

// // //           <div className="chart">

// // //             {chartData.map((item, index) => (

// // //               <div className="chart-column" key={index}>

// // //                 <div
// // //                   className="chart-bar"
// // //                   style={{
// // //                     height: `${Math.max(
// // //                       (item.amount / maxCollection) * 85,
// // //                       2
// // //                     )}%`
// // //                   }}
// // //                   title={`₹${item.amount.toLocaleString("en-IN")}`}
// // //                 />

// // //                 <span>{item.month}</span>

// // //               </div>

// // //             ))}

// // //           </div>

// // //         </div>

// // //         {/* Membership Status */}

// // //         <div className="panel membership-panel">

// // //           <h2>Membership Status</h2>

// // //           <div className="membership-content">

// // //             <div
// // //               className="donut"
// // //               style={{
// // //                 background: `conic-gradient(
// // //                   #ffc400 0% ${
// // //                     totalMembers
// // //                       ? (activeMembers / totalMembers) * 100
// // //                       : 0
// // //                   }%,
// // //                   #222 ${
// // //                     totalMembers
// // //                       ? (activeMembers / totalMembers) * 100
// // //                       : 0
// // //                   }% ${
// // //                     totalMembers
// // //                       ? ((activeMembers + expiredMembers) /
// // //                           totalMembers) * 100
// // //                       : 0
// // //                   }%,
// // //                   #ccc 0% 100%
// // //                 )`
// // //               }}
// // //             >

// // //               <div className="donut-inner">
// // //                 <h2>{totalMembers}</h2>
// // //                 <p>Members</p>
// // //               </div>

// // //             </div>

// // //             <div className="membership-info">

// // //               <p>
// // //                 <span className="dot yellow-dot"></span>
// // //                 Active <b>{activeMembers}</b>
// // //               </p>

// // //               <p>
// // //                 <span className="dot black-dot"></span>
// // //                 Expired <b>{expiredMembers}</b>
// // //               </p>

// // //               <p>
// // //                 <span className="dot grey-dot"></span>
// // //                 Pending <b>{pendingMembers}</b>
// // //               </p>

// // //             </div>

// // //           </div>

// // //         </div>

// // //       </div>

// // //       {/* Recent Records */}

// // //       <div className="bottom-grid">

// // //         {/* Recent Admissions */}

// // //         <div className="panel">

// // //           <div className="panel-heading">
// // //             <h2>Recent Admissions</h2>
// // //           </div>

// // //           {recentAdmissions.length > 0 ? (

// // //             recentAdmissions.map((member) => (

// // //               <div className="record-row" key={member.id}>

// // //                 <div className="member-avatar">
// // //                   {member.photo ? (
// // //                     <img
// // //                       src={member.photo}
// // //                       alt={member.name}
// // //                       style={{
// // //                         width: "100%",
// // //                         height: "100%",
// // //                         objectFit: "cover",
// // //                         borderRadius: "50%"
// // //                       }}
// // //                     />
// // //                   ) : (
// // //                     member.name?.charAt(0).toUpperCase()
// // //                   )}
// // //                 </div>

// // //                 <div className="record-info">

// // //                   <h4>{member.name}</h4>

// // //                   <p>
// // //                     {member.id} | {formatDate(member.admissionDate)}
// // //                   </p>

// // //                 </div>

// // //                 <span
// // //                   className={
// // //                     getMembershipStatus(member) === "Active"
// // //                       ? "status-active"
// // //                       : "status-expired"
// // //                   }
// // //                 >
// // //                   {getMembershipStatus(member)}
// // //                 </span>

// // //               </div>

// // //             ))

// // //           ) : (

// // //             <p className="dashboard-empty">
// // //               No members added yet.
// // //             </p>

// // //           )}

// // //         </div>

// // //         {/* Expiring Members */}

// // //         <div className="panel">

// // //           <div className="panel-heading">
// // //             <h2>Membership Expiring Soon</h2>
// // //           </div>

// // //           {expiringMembers.length > 0 ? (

// // //             expiringMembers.map((member) => {

// // //               const expiry = getDate(member.expiryDate);

// // //               const days = Math.ceil(
// // //                 (expiry - today) / (1000 * 60 * 60 * 24)
// // //               );

// // //               return (

// // //                 <div className="record-row" key={member.id}>

// // //                   <div className="member-avatar">
// // //                     {member.name?.charAt(0).toUpperCase()}
// // //                   </div>

// // //                   <div className="record-info">

// // //                     <h4>{member.name}</h4>

// // //                     <p>Expires: {formatDate(member.expiryDate)}</p>

// // //                   </div>

// // //                   <span className="status-expired">
// // //                     {days === 0 ? "Today" : `${days} Days`}
// // //                   </span>

// // //                 </div>

// // //               );

// // //             })

// // //           ) : (

// // //             <p className="dashboard-empty">
// // //               No memberships expiring in the next 7 days.
// // //             </p>

// // //           )}

// // //         </div>

// // //       </div>

// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;
















// // import React, { useEffect, useMemo, useState } from "react";
// // import {
// //   Users,
// //   UserPlus,
// //   CreditCard,
// //   Wallet,
// //   CalendarDays,
// //   TrendingUp,
// //   AlertCircle,
// //   ArrowUpRight,
// //   RefreshCw
// // } from "lucide-react";

// // import "./Dashboard.css";

// // const Dashboard = () => {
// //   const [members, setMembers] = useState([]);
// //   const [expenses, setExpenses] = useState([]);

// //   const [refreshKey, setRefreshKey] = useState(0);

// //   const today = new Date();

// //   // LOAD REAL DATA
// //   const loadDashboardData = () => {
// //     try {
// //       const savedMembers = JSON.parse(
// //         localStorage.getItem("gymMembers") || "[]"
// //       );

// //       const savedExpenses = JSON.parse(
// //         localStorage.getItem("gymExpenses") || "[]"
// //       );

// //       setMembers(Array.isArray(savedMembers) ? savedMembers : []);
// //       setExpenses(Array.isArray(savedExpenses) ? savedExpenses : []);
// //     } catch (error) {
// //       console.error("Dashboard Error:", error);
// //     }
// //   };

// //   useEffect(() => {
// //     loadDashboardData();

// //     const handleUpdate = () => loadDashboardData();

// //     window.addEventListener("storage", handleUpdate);
// //     window.addEventListener("focus", handleUpdate);
// //     window.addEventListener("gymDataUpdated", handleUpdate);

// //     return () => {
// //       window.removeEventListener("storage", handleUpdate);
// //       window.removeEventListener("focus", handleUpdate);
// //       window.removeEventListener("gymDataUpdated", handleUpdate);
// //     };
// //   }, [refreshKey]);

// //   // DATE HELPERS
// //   const getDate = (value) => {
// //     if (!value) return null;

// //     const date = new Date(value);

// //     return Number.isNaN(date.getTime()) ? null : date;
// //   };

// //   const formatDate = (value) => {
// //     const date = getDate(value);

// //     if (!date) return "-";

// //     return date.toLocaleDateString("en-IN", {
// //       day: "2-digit",
// //       month: "short",
// //       year: "numeric"
// //     });
// //   };

// //   const isSameMonth = (value) => {
// //     const date = getDate(value);

// //     return (
// //       date &&
// //       date.getMonth() === today.getMonth() &&
// //       date.getFullYear() === today.getFullYear()
// //     );
// //   };

// //   // MEMBERSHIP STATUS
// //   const getMembershipStatus = (member) => {
// //     const expiry = getDate(member.expiryDate);

// //     if (Number(member.pending || 0) > 0) {
// //       return "Pending";
// //     }

// //     if (!expiry) {
// //       return "Unknown";
// //     }

// //     return expiry < today ? "Expired" : "Active";
// //   };

// //   // ALL PAYMENTS
// //   const allPayments = useMemo(() => {
// //     return members.flatMap((member) =>
// //       (member.paymentHistory || []).map((payment) => ({
// //         ...payment,
// //         memberName: member.name
// //       }))
// //     );
// //   }, [members]);

// //   // MONTHLY COLLECTION
// //   const monthlyCollection = allPayments
// //     .filter((payment) => isSameMonth(payment.date))
// //     .reduce(
// //       (total, payment) =>
// //         total + Number(payment.amount || 0),
// //       0
// //     );

// //   // MONTHLY EXPENSES
// //   const monthlyExpenses = expenses
// //     .filter((expense) => isSameMonth(expense.date))
// //     .reduce(
// //       (total, expense) =>
// //         total + Number(expense.amount || 0),
// //       0
// //     );

// //   // MEMBER STATISTICS
// //   const totalMembers = members.length;

// //   const newAdmissions = members.filter((member) =>
// //     isSameMonth(member.admissionDate)
// //   ).length;

// //   const activeMembers = members.filter(
// //     (member) => getMembershipStatus(member) === "Active"
// //   ).length;

// //   const expiredMembers = members.filter(
// //     (member) => getMembershipStatus(member) === "Expired"
// //   ).length;

// //   const pendingMembers = members.filter(
// //     (member) => getMembershipStatus(member) === "Pending"
// //   ).length;

// //   // RECENT ADMISSIONS
// //   const recentAdmissions = [...members]
// //     .sort(
// //       (a, b) =>
// //         (getDate(b.admissionDate)?.getTime() || 0) -
// //         (getDate(a.admissionDate)?.getTime() || 0)
// //     )
// //     .slice(0, 5);

// //   // EXPIRING MEMBERS
// //   const expiringMembers = members
// //     .filter((member) => {
// //       const expiry = getDate(member.expiryDate);

// //       if (!expiry) return false;

// //       const difference = Math.ceil(
// //         (expiry - today) / (1000 * 60 * 60 * 24)
// //       );

// //       return difference >= 0 && difference <= 7;
// //     })
// //     .sort(
// //       (a, b) =>
// //         getDate(a.expiryDate) - getDate(b.expiryDate)
// //     )
// //     .slice(0, 5);

// //   // LAST 7 MONTHS COLLECTION
// //   const chartData = [];

// //   for (let i = 6; i >= 0; i--) {
// //     const monthDate = new Date(
// //       today.getFullYear(),
// //       today.getMonth() - i,
// //       1
// //     );

// //     const total = allPayments
// //       .filter((payment) => {
// //         const date = getDate(payment.date);

// //         return (
// //           date &&
// //           date.getMonth() === monthDate.getMonth() &&
// //           date.getFullYear() === monthDate.getFullYear()
// //         );
// //       })
// //       .reduce(
// //         (sum, payment) =>
// //           sum + Number(payment.amount || 0),
// //         0
// //       );

// //     chartData.push({
// //       month: monthDate.toLocaleDateString("en-IN", {
// //         month: "short"
// //       }),
// //       amount: total
// //     });
// //   }

// //   const maxCollection = Math.max(
// //     ...chartData.map((item) => item.amount),
// //     1
// //   );

// //   const membershipPercent = totalMembers
// //     ? (activeMembers / totalMembers) * 100
// //     : 0;

// //   const expiredPercent = totalMembers
// //     ? (expiredMembers / totalMembers) * 100
// //     : 0;

// //   const pendingPercent = totalMembers
// //     ? (pendingMembers / totalMembers) * 100
// //     : 0;

// //   // STAT CARDS
// //   const stats = [
// //     {
// //       title: "Total Members",
// //       value: totalMembers,
// //       note: "Registered Members",
// //       icon: Users,
// //       color: "white"
// //     },
// //     {
// //       title: "New Admissions",
// //       value: newAdmissions,
// //       note: "This month",
// //       icon: UserPlus,
// //       color: "yellow"
// //     },
// //     {
// //       title: "Monthly Collection",
// //       value: `₹${monthlyCollection.toLocaleString("en-IN")}`,
// //       note: "Actual payments received",
// //       icon: CreditCard,
// //       color: "white"
// //     },
// //     {
// //       title: "Total Expenses",
// //       value: `₹${monthlyExpenses.toLocaleString("en-IN")}`,
// //       note: "This month",
// //       icon: Wallet,
// //       color: "yellow"
// //     }
// //   ];

// //   return (
// //     <div className="dashboard">

// //       {/* HEADER */}

// //       <div className="dashboard-heading">

// //         <div>
// //           <h1>Welcome Back, Admin 👋</h1>
// //           <p>Here's your gym overview for today.</p>
// //         </div>

// //         <div className="dashboard-date">
// //           <CalendarDays size={19} />

// //           <span>
// //             {today.toLocaleDateString("en-IN", {
// //               day: "2-digit",
// //               month: "long",
// //               year: "numeric"
// //             })}
// //           </span>

// //           <button
// //             onClick={() => setRefreshKey((prev) => prev + 1)}
// //             title="Refresh Dashboard"
// //           >
// //             <RefreshCw size={17} />
// //           </button>
// //         </div>

// //       </div>

// //       {/* STATISTICS */}

// //       <div className="dashboard-stats">

// //         {stats.map((item, index) => {
// //           const Icon = item.icon;

// //           return (
// //             <div
// //               className={`dashboard-stat ${item.color}`}
// //               key={index}
// //             >

// //               <div className="dashboard-stat-top">
// //                 <div className="dashboard-stat-icon">
// //                   <Icon size={25} />
// //                 </div>

// //                 <ArrowUpRight size={19} />
// //               </div>

// //               <p>{item.title}</p>

// //               <h2>{item.value}</h2>

// //               <span>{item.note}</span>

// //             </div>
// //           );
// //         })}

// //       </div>

// //       {/* CHARTS */}

// //       <div className="dashboard-middle">

// //         {/* COLLECTION CHART */}

// //         <div className="dashboard-panel collection-panel">

// //           <div className="dashboard-panel-heading">
// //             <div>
// //               <h2>Monthly Collection</h2>
// //               <p>Your payment collection overview</p>
// //             </div>

// //             <span className="chart-period">
// //               Last 7 Months
// //             </span>
// //           </div>

// //           <div className="dashboard-chart">

// //             {chartData.map((item, index) => {

// //               const barHeight = item.amount > 0
// //                 ? Math.max(
// //                     (item.amount / maxCollection) * 100,
// //                     4
// //                   )
// //                 : 0;

// //               return (
// //                 <div
// //                   className="dashboard-chart-column"
// //                   key={index}
// //                 >

// //                   <div className="dashboard-chart-bar-area">

// //                     {item.amount > 0 && (
// //                       <span className="chart-tooltip">
// //                         ₹{item.amount.toLocaleString("en-IN")}
// //                       </span>
// //                     )}

// //                     <div
// //                       className={`dashboard-chart-bar ${
// //                         item.amount === 0 ? "empty-bar" : ""
// //                       }`}
// //                       style={{
// //                         height: `${barHeight}%`
// //                       }}
// //                     />

// //                   </div>

// //                   <span className="chart-month">
// //                     {item.month}
// //                   </span>

// //                 </div>
// //               );
// //             })}

// //           </div>

// //           {allPayments.length === 0 && (
// //             <p className="dashboard-chart-empty">
// //               No payment records available yet.
// //             </p>
// //           )}

// //         </div>

// //         {/* MEMBERSHIP STATUS */}

// //         <div className="dashboard-panel membership-panel">

// //           <div className="dashboard-panel-heading">
// //             <div>
// //               <h2>Membership Status</h2>
// //               <p>Current member overview</p>
// //             </div>
// //           </div>

// //           <div className="membership-content">

// //             <div
// //               className="membership-donut"
// //               style={{
// //                 background: totalMembers
// //                   ? `conic-gradient(
// //                       #ffc400 0% ${membershipPercent}%,
// //                       #252525 ${membershipPercent}% ${
// //                         membershipPercent + expiredPercent
// //                       }%,
// //                       #d5d5d5 ${
// //                         membershipPercent + expiredPercent
// //                       }% 100%
// //                     )`
// //                   : "#e5e5e5"
// //               }}
// //             >

// //               <div className="membership-donut-inner">
// //                 <h2>{totalMembers}</h2>
// //                 <p>Members</p>
// //               </div>

// //             </div>

// //             <div className="membership-legend">

// //               <div>
// //                 <span className="legend-dot active-dot" />
// //                 <p>Active</p>
// //                 <b>{activeMembers}</b>
// //               </div>

// //               <div>
// //                 <span className="legend-dot expired-dot" />
// //                 <p>Expired</p>
// //                 <b>{expiredMembers}</b>
// //               </div>

// //               <div>
// //                 <span className="legend-dot pending-dot" />
// //                 <p>Pending</p>
// //                 <b>{pendingMembers}</b>
// //               </div>

// //             </div>

// //           </div>

// //         </div>

// //       </div>

// //       {/* RECENT RECORDS */}

// //       <div className="dashboard-bottom">

// //         {/* RECENT ADMISSIONS */}

// //         <div className="dashboard-panel">

// //           <div className="dashboard-panel-heading">
// //             <div>
// //               <h2>Recent Admissions</h2>
// //               <p>Recently registered members</p>
// //             </div>
// //           </div>

// //           {recentAdmissions.length > 0 ? (
// //             recentAdmissions.map((member) => (

// //               <div
// //                 className="dashboard-record"
// //                 key={member.id}
// //               >

// //                 <div className="dashboard-member-avatar">

// //                   {member.photo ? (
// //                     <img
// //                       src={member.photo}
// //                       alt={member.name}
// //                     />
// //                   ) : (
// //                     member.name?.charAt(0).toUpperCase()
// //                   )}

// //                 </div>

// //                 <div className="dashboard-record-info">

// //                   <h4>{member.name}</h4>

// //                   <p>
// //                     {member.id || "Member"} |
// //                     {" "}{formatDate(member.admissionDate)}
// //                   </p>

// //                 </div>

// //                 <span
// //                   className={`dashboard-status ${
// //                     getMembershipStatus(member).toLowerCase()
// //                   }`}
// //                 >
// //                   {getMembershipStatus(member)}
// //                 </span>

// //               </div>

// //             ))
// //           ) : (
// //             <div className="dashboard-empty">
// //               <Users size={35} />
// //               <h3>No Members Found</h3>
// //               <p>Add your first gym member.</p>
// //             </div>
// //           )}

// //         </div>

// //         {/* EXPIRING MEMBERS */}

// //         <div className="dashboard-panel">

// //           <div className="dashboard-panel-heading">
// //             <div>
// //               <h2>Membership Expiring Soon</h2>
// //               <p>Memberships expiring within 7 days</p>
// //             </div>
// //           </div>

// //           {expiringMembers.length > 0 ? (
// //             expiringMembers.map((member) => {

// //               const expiry = getDate(member.expiryDate);

// //               const days = Math.ceil(
// //                 (expiry - today) / (1000 * 60 * 60 * 24)
// //               );

// //               return (
// //                 <div
// //                   className="dashboard-record"
// //                   key={member.id}
// //                 >

// //                   <div className="dashboard-member-avatar">
// //                     {member.name?.charAt(0).toUpperCase()}
// //                   </div>

// //                   <div className="dashboard-record-info">
// //                     <h4>{member.name}</h4>

// //                     <p>
// //                       Expires: {formatDate(member.expiryDate)}
// //                     </p>
// //                   </div>

// //                   <span className="expiry-badge">
// //                     {days === 0 ? "Today" : `${days} Days`}
// //                   </span>

// //                 </div>
// //               );
// //             })
// //           ) : (
// //             <div className="dashboard-empty">
// //               <AlertCircle size={35} />
// //               <h3>No Expiring Memberships</h3>
// //               <p>No memberships expiring in the next 7 days.</p>
// //             </div>
// //           )}

// //         </div>

// //       </div>

// //     </div>
// //   );
// // };

// // export default Dashboard;

















// import React, { useEffect, useMemo, useState } from "react";

// import {
//   Users,
//   UserPlus,
//   CreditCard,
//   Wallet,
//   CalendarDays,
//   AlertCircle,
//   ArrowUpRight,
//   RefreshCw
// } from "lucide-react";

// import "./Dashboard.css";

// const Dashboard = () => {
//   const [members, setMembers] = useState([]);
//   const [expenses, setExpenses] = useState([]);

//   const today = new Date();

//   // LOAD REAL DATA
//   const loadDashboardData = () => {
//     try {
//       const savedMembers = JSON.parse(
//         localStorage.getItem("gymMembers") || "[]"
//       );

//       const savedExpenses = JSON.parse(
//         localStorage.getItem("gymExpenses") || "[]"
//       );

//       setMembers(Array.isArray(savedMembers) ? savedMembers : []);
//       setExpenses(Array.isArray(savedExpenses) ? savedExpenses : []);

//     } catch (error) {
//       console.error("Dashboard Data Error:", error);
//     }
//   };

//   useEffect(() => {
//     loadDashboardData();

//     const handleUpdate = () => loadDashboardData();

//     window.addEventListener("storage", handleUpdate);
//     window.addEventListener("focus", handleUpdate);
//     window.addEventListener("gymDataUpdated", handleUpdate);

//     return () => {
//       window.removeEventListener("storage", handleUpdate);
//       window.removeEventListener("focus", handleUpdate);
//       window.removeEventListener("gymDataUpdated", handleUpdate);
//     };
//   }, []);

//   // DATE HELPERS
//   const getDate = (value) => {
//     if (!value) return null;

//     const date = new Date(value);

//     return Number.isNaN(date.getTime()) ? null : date;
//   };

//   const formatDate = (value) => {
//     const date = getDate(value);

//     if (!date) return "-";

//     return date.toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric"
//     });
//   };

//   const isSameMonth = (value) => {
//     const date = getDate(value);

//     return (
//       date &&
//       date.getMonth() === today.getMonth() &&
//       date.getFullYear() === today.getFullYear()
//     );
//   };

//   // MEMBERSHIP DAYS REMAINING
//   const getDaysRemaining = (member) => {
//     const expiry = getDate(member.expiryDate);

//     if (!expiry) return null;

//     const todayDate = new Date();
//     todayDate.setHours(0, 0, 0, 0);

//     expiry.setHours(0, 0, 0, 0);

//     return Math.ceil(
//       (expiry.getTime() - todayDate.getTime()) /
//       (1000 * 60 * 60 * 24)
//     );
//   };

//   // MEMBERSHIP STATUS
//   const getMembershipStatus = (member) => {
//     const days = getDaysRemaining(member);

//     if (days === null) return "Unknown";

//     if (days < 0) return "Expired";

//     if (Number(member.pending || 0) > 0) {
//       return "Pending";
//     }

//     return "Active";
//   };

//   // ALL PAYMENTS
//   const allPayments = useMemo(() => {
//     return members.flatMap((member) =>
//       (member.paymentHistory || []).map((payment) => ({
//         ...payment,
//         memberName: member.name
//       }))
//     );
//   }, [members]);

//   // MONTHLY COLLECTION
//   const monthlyCollection = allPayments
//     .filter((payment) => isSameMonth(payment.date))
//     .reduce(
//       (total, payment) =>
//         total + Number(payment.amount || 0),
//       0
//     );

//   // MONTHLY EXPENSES
//   const monthlyExpenses = expenses
//     .filter((expense) => isSameMonth(expense.date))
//     .reduce(
//       (total, expense) =>
//         total + Number(expense.amount || 0),
//       0
//     );

//   // MEMBER STATISTICS
//   const totalMembers = members.length;

//   const newAdmissions = members.filter((member) =>
//     isSameMonth(member.admissionDate)
//   ).length;

//   const activeMembers = members.filter(
//     (member) => getMembershipStatus(member) === "Active"
//   ).length;

//   const expiredMembers = members.filter(
//     (member) => getMembershipStatus(member) === "Expired"
//   ).length;

//   const pendingMembers = members.filter(
//     (member) => getMembershipStatus(member) === "Pending"
//   ).length;

//   // RECENT ADMISSIONS
//   const recentAdmissions = [...members]
//     .sort((a, b) => {
//       return (
//         (getDate(b.admissionDate)?.getTime() || 0) -
//         (getDate(a.admissionDate)?.getTime() || 0)
//       );
//     })
//     .slice(0, 5);

//   // MEMBERSHIP EXPIRING WITHIN 7 DAYS
//   const expiringMembers = members
//     .filter((member) => {
//       const days = getDaysRemaining(member);

//       return days !== null && days >= 0 && days <= 7;
//     })
//     .sort((a, b) => {
//       return getDaysRemaining(a) - getDaysRemaining(b);
//     })
//     .slice(0, 5);

//   // LAST 7 MONTHS COLLECTION
//   const chartData = [];

//   for (let i = 6; i >= 0; i--) {
//     const monthDate = new Date(
//       today.getFullYear(),
//       today.getMonth() - i,
//       1
//     );

//     const total = allPayments
//       .filter((payment) => {
//         const date = getDate(payment.date);

//         return (
//           date &&
//           date.getMonth() === monthDate.getMonth() &&
//           date.getFullYear() === monthDate.getFullYear()
//         );
//       })
//       .reduce(
//         (sum, payment) =>
//           sum + Number(payment.amount || 0),
//         0
//       );

//     chartData.push({
//       month: monthDate.toLocaleDateString("en-IN", {
//         month: "short"
//       }),
//       amount: total
//     });
//   }

//   const maxCollection = Math.max(
//     ...chartData.map((item) => item.amount),
//     1
//   );

//   // MEMBERSHIP CHART
//   const activePercent = totalMembers
//     ? (activeMembers / totalMembers) * 100
//     : 0;

//   const expiredPercent = totalMembers
//     ? (expiredMembers / totalMembers) * 100
//     : 0;

//   // STATISTICS CARDS
//   const stats = [
//     {
//       title: "Total Members",
//       value: totalMembers,
//       note: "Registered Members",
//       icon: Users,
//       color: "white"
//     },
//     {
//       title: "New Admissions",
//       value: newAdmissions,
//       note: "This month",
//       icon: UserPlus,
//       color: "yellow"
//     },
//     {
//       title: "Monthly Collection",
//       value: `₹${monthlyCollection.toLocaleString("en-IN")}`,
//       note: "Actual payments received",
//       icon: CreditCard,
//       color: "white"
//     },
//     {
//       title: "Total Expenses",
//       value: `₹${monthlyExpenses.toLocaleString("en-IN")}`,
//       note: "This month",
//       icon: Wallet,
//       color: "yellow"
//     }
//   ];

//   return (
//     <div className="dashboard">

//       {/* HEADER */}

//       <div className="dashboard-heading">

//         <div>
//           <h1>Welcome Back, Admin 👋</h1>
//           <p>Here's your gym overview for today.</p>
//         </div>

//         <div className="dashboard-date">

//           <CalendarDays size={19} />

//           <span>
//             {today.toLocaleDateString("en-IN", {
//               day: "2-digit",
//               month: "long",
//               year: "numeric"
//             })}
//           </span>

//           <button
//             onClick={loadDashboardData}
//             title="Refresh Dashboard"
//           >
//             <RefreshCw size={17} />
//           </button>

//         </div>

//       </div>

//       {/* STATISTICS */}

//       <div className="dashboard-stats">

//         {stats.map((item, index) => {
//           const Icon = item.icon;

//           return (
//             <div
//               className={`dashboard-stat ${item.color}`}
//               key={index}
//             >

//               <div className="dashboard-stat-top">

//                 <div className="dashboard-stat-icon">
//                   <Icon size={25} />
//                 </div>

//                 <ArrowUpRight size={19} />

//               </div>

//               <p>{item.title}</p>

//               <h2>{item.value}</h2>

//               <span>{item.note}</span>

//             </div>
//           );
//         })}

//       </div>

//       {/* CHARTS */}

//       <div className="dashboard-middle">

//         {/* MONTHLY COLLECTION */}

//         <div className="dashboard-panel collection-panel">

//           <div className="dashboard-panel-heading">

//             <div>
//               <h2>Monthly Collection</h2>
//               <p>Your payment collection overview</p>
//             </div>

//             <span className="chart-period">
//               Last 7 Months
//             </span>

//           </div>

//           <div className="dashboard-chart">

//             {chartData.map((item, index) => {

//               const barHeight =
//                 item.amount > 0
//                   ? Math.max(
//                       (item.amount / maxCollection) * 100,
//                       4
//                     )
//                   : 0;

//               return (
//                 <div
//                   className="dashboard-chart-column"
//                   key={index}
//                 >

//                   <div className="dashboard-chart-bar-area">

//                     {item.amount > 0 && (
//                       <span className="chart-tooltip">
//                         ₹{item.amount.toLocaleString("en-IN")}
//                       </span>
//                     )}

//                     <div
//                       className={`dashboard-chart-bar ${
//                         item.amount === 0 ? "empty-bar" : ""
//                       }`}
//                       style={{
//                         height: `${barHeight}%`
//                       }}
//                     />

//                   </div>

//                   <span className="chart-month">
//                     {item.month}
//                   </span>

//                 </div>
//               );
//             })}

//           </div>

//           {allPayments.length === 0 && (
//             <p className="dashboard-chart-empty">
//               No payment records available yet.
//             </p>
//           )}

//         </div>

//         {/* MEMBERSHIP STATUS */}

//         <div className="dashboard-panel membership-panel">

//           <div className="dashboard-panel-heading">

//             <div>
//               <h2>Membership Status</h2>
//               <p>Current member overview</p>
//             </div>

//           </div>

//           <div className="membership-content">

//             <div
//               className="membership-donut"
//               style={{
//                 background: totalMembers
//                   ? `conic-gradient(
//                       #ffc400 0% ${activePercent}%,
//                       #252525 ${activePercent}% ${
//                         activePercent + expiredPercent
//                       }%,
//                       #d5d5d5 ${
//                         activePercent + expiredPercent
//                       }% 100%
//                     )`
//                   : "#e5e5e5"
//               }}
//             >

//               <div className="membership-donut-inner">
//                 <h2>{totalMembers}</h2>
//                 <p>Members</p>
//               </div>

//             </div>

//             <div className="membership-legend">

//               <div>
//                 <span className="legend-dot active-dot" />
//                 <p>Active</p>
//                 <b>{activeMembers}</b>
//               </div>

//               <div>
//                 <span className="legend-dot expired-dot" />
//                 <p>Expired</p>
//                 <b>{expiredMembers}</b>
//               </div>

//               <div>
//                 <span className="legend-dot pending-dot" />
//                 <p>Pending</p>
//                 <b>{pendingMembers}</b>
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* RECENT RECORDS */}

//       <div className="dashboard-bottom">

//         {/* RECENT ADMISSIONS */}

//         <div className="dashboard-panel">

//           <div className="dashboard-panel-heading">

//             <div>
//               <h2>Recent Admissions</h2>
//               <p>Members and their remaining membership</p>
//             </div>

//           </div>

//           {recentAdmissions.length > 0 ? (

//             recentAdmissions.map((member) => {

//               const days = getDaysRemaining(member);
//               const status = getMembershipStatus(member);

//               return (
//                 <div
//                   className="dashboard-record"
//                   key={member.id}
//                 >

//                   <div className="dashboard-member-avatar">

//                     {member.photo ? (
//                       <img
//                         src={member.photo}
//                         alt={member.name}
//                       />
//                     ) : (
//                       member.name?.charAt(0).toUpperCase()
//                     )}

//                   </div>

//                   <div className="dashboard-record-info">

//                     <h4>{member.name}</h4>

//                     <p>
//                       {member.id || "Member"} |
//                       {" "}Joined: {formatDate(member.admissionDate)}
//                     </p>

//                     {/* REMAINING MEMBERSHIP */}

//                     <div
//                       className={`member-days-left ${
//                         days === null
//                           ? "days-unknown"
//                           : days < 0
//                           ? "days-expired"
//                           : days <= 7
//                           ? "days-warning"
//                           : "days-active"
//                       }`}
//                     >

//                       {days === null
//                         ? "Expiry date not available"
//                         : days < 0
//                         ? `Expired ${Math.abs(days)} days ago`
//                         : days === 0
//                         ? "Expires Today"
//                         : `${days} Days Membership Left`}

//                     </div>

//                   </div>

//                   <span
//                     className={`dashboard-status ${status.toLowerCase()}`}
//                   >
//                     {status}
//                   </span>

//                 </div>
//               );

//             })

//           ) : (

//             <div className="dashboard-empty">

//               <Users size={35} />

//               <h3>No Members Found</h3>

//               <p>Add your first gym member.</p>

//             </div>

//           )}

//         </div>

//         {/* EXPIRING MEMBERS */}

//         <div className="dashboard-panel">

//           <div className="dashboard-panel-heading">

//             <div>
//               <h2>Membership Expiring Soon</h2>
//               <p>Memberships expiring within 7 days</p>
//             </div>

//           </div>

//           {expiringMembers.length > 0 ? (

//             expiringMembers.map((member) => {

//               const days = getDaysRemaining(member);

//               return (
//                 <div
//                   className="dashboard-record"
//                   key={member.id}
//                 >

//                   <div className="dashboard-member-avatar">

//                     {member.photo ? (
//                       <img
//                         src={member.photo}
//                         alt={member.name}
//                       />
//                     ) : (
//                       member.name?.charAt(0).toUpperCase()
//                     )}

//                   </div>

//                   <div className="dashboard-record-info">

//                     <h4>{member.name}</h4>

//                     <p>
//                       Expires: {formatDate(member.expiryDate)}
//                     </p>

//                   </div>

//                   <span className="expiry-badge">

//                     {days === 0
//                       ? "Today"
//                       : `${days} Days Left`}

//                   </span>

//                 </div>
//               );

//             })

//           ) : (

//             <div className="dashboard-empty">

//               <AlertCircle size={35} />

//               <h3>No Expiring Memberships</h3>

//               <p>
//                 No memberships expiring in the next 7 days.
//               </p>

//             </div>

//           )}

//         </div>

//       </div>

//     </div>
//   );
// };

// export default Dashboard;






import React, { useEffect, useMemo, useState } from "react";

import {
  Users,
  UserPlus,
  CreditCard,
  Wallet,
  CalendarDays,
  AlertCircle,
  ArrowUpRight,
  RefreshCw,
  Dumbbell,
  ArrowRight,
  Activity,
  Flame
} from "lucide-react";

import "./Dashboard.css";

const Dashboard = () => {
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);

  const today = new Date();

  // LOAD DATA
  const loadDashboardData = () => {
    try {
      const savedMembers = JSON.parse(
        localStorage.getItem("gymMembers") || "[]"
      );

      const savedExpenses = JSON.parse(
        localStorage.getItem("gymExpenses") || "[]"
      );

      setMembers(Array.isArray(savedMembers) ? savedMembers : []);
      setExpenses(Array.isArray(savedExpenses) ? savedExpenses : []);
    } catch (error) {
      console.error("Dashboard Data Error:", error);
    }
  };

  useEffect(() => {
    loadDashboardData();

    const handleUpdate = () => loadDashboardData();

    window.addEventListener("storage", handleUpdate);
    window.addEventListener("focus", handleUpdate);
    window.addEventListener("gymDataUpdated", handleUpdate);

    return () => {
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener("focus", handleUpdate);
      window.removeEventListener("gymDataUpdated", handleUpdate);
    };
  }, []);

  // DATE HELPERS
  const getDate = (value) => {
    if (!value) return null;

    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? null : date;
  };

  const formatDate = (value) => {
    const date = getDate(value);

    if (!date) return "-";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const isSameMonth = (value) => {
    const date = getDate(value);

    return (
      date &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  // MEMBERSHIP DAYS
  const getDaysRemaining = (member) => {
    const expiry = getDate(member.expiryDate);

    if (!expiry) return null;

    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    expiry.setHours(0, 0, 0, 0);

    return Math.ceil(
      (expiry.getTime() - currentDate.getTime()) /
        (1000 * 60 * 60 * 24)
    );
  };

  // MEMBERSHIP STATUS
  const getMembershipStatus = (member) => {
    const days = getDaysRemaining(member);

    if (days === null) return "Unknown";
    if (days < 0) return "Expired";
    if (Number(member.pending || 0) > 0) return "Pending";

    return "Active";
  };

  // ALL PAYMENTS
  const allPayments = useMemo(() => {
    return members.flatMap((member) =>
      (member.paymentHistory || []).map((payment) => ({
        ...payment,
        memberName: member.name
      }))
    );
  }, [members]);

  // MONTHLY COLLECTION
  const monthlyCollection = allPayments
    .filter((payment) => isSameMonth(payment.date))
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  // MONTHLY EXPENSES
  const monthlyExpenses = expenses
    .filter((expense) => isSameMonth(expense.date))
    .reduce(
      (total, expense) => total + Number(expense.amount || 0),
      0
    );

  // MEMBER STATISTICS
  const totalMembers = members.length;

  const newAdmissions = members.filter((member) =>
    isSameMonth(member.admissionDate)
  ).length;

  const activeMembers = members.filter(
    (member) => getMembershipStatus(member) === "Active"
  ).length;

  const expiredMembers = members.filter(
    (member) => getMembershipStatus(member) === "Expired"
  ).length;

  const pendingMembers = members.filter(
    (member) => getMembershipStatus(member) === "Pending"
  ).length;

  // RECENT ADMISSIONS
  const recentAdmissions = [...members]
    .sort(
      (a, b) =>
        (getDate(b.admissionDate)?.getTime() || 0) -
        (getDate(a.admissionDate)?.getTime() || 0)
    )
    .slice(0, 5);

  // EXPIRING MEMBERS
  const expiringMembers = members
    .filter((member) => {
      const days = getDaysRemaining(member);
      return days !== null && days >= 0 && days <= 7;
    })
    .sort(
      (a, b) => getDaysRemaining(a) - getDaysRemaining(b)
    )
    .slice(0, 5);

  // LAST 7 MONTHS COLLECTION
  const chartData = [];

  for (let i = 6; i >= 0; i--) {
    const monthDate = new Date(
      today.getFullYear(),
      today.getMonth() - i,
      1
    );

    const total = allPayments
      .filter((payment) => {
        const date = getDate(payment.date);

        return (
          date &&
          date.getMonth() === monthDate.getMonth() &&
          date.getFullYear() === monthDate.getFullYear()
        );
      })
      .reduce(
        (sum, payment) => sum + Number(payment.amount || 0),
        0
      );

    chartData.push({
      month: monthDate.toLocaleDateString("en-IN", {
        month: "short"
      }),
      amount: total
    });
  }

  const maxCollection = Math.max(
    ...chartData.map((item) => item.amount),
    1
  );

  const activePercent = totalMembers
    ? (activeMembers / totalMembers) * 100
    : 0;

  const expiredPercent = totalMembers
    ? (expiredMembers / totalMembers) * 100
    : 0;

  // STATISTICS
  const stats = [
    {
      title: "Total Members",
      value: totalMembers,
      note: "Registered Members",
      icon: Users,
      color: "dark"
    },
    {
      title: "New Admissions",
      value: newAdmissions,
      note: "This Month",
      icon: UserPlus,
      color: "orange"
    },
    {
      title: "Monthly Collection",
      value: `₹${monthlyCollection.toLocaleString("en-IN")}`,
      note: "Payments Received",
      icon: CreditCard,
      color: "dark"
    },
    {
      title: "Total Expenses",
      value: `₹${monthlyExpenses.toLocaleString("en-IN")}`,
      note: "This Month",
      icon: Wallet,
      color: "orange"
    }
  ];

  return (
    <div className="dashboard">

      {/* HEADER */}
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-kicker">
            SUPMER GYM / OVERVIEW
          </span>

          <h1>
            Manage Your <span>Fitness Business.</span>
          </h1>

          <p>
            Welcome back, Admin. Here's what's happening at your gym.
          </p>
        </div>

        <div className="dashboard-date">
          <CalendarDays size={18} />

          <span>
            {today.toLocaleDateString("en-IN", {
              day: "2-digit",
              month: "long",
              year: "numeric"
            })}
          </span>

          <button
            onClick={loadDashboardData}
            title="Refresh Dashboard"
          >
            <RefreshCw size={17} />
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="dashboard-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`dashboard-stat ${item.color}`}
              key={index}
            >
              <div className="dashboard-stat-top">
                <div className="dashboard-stat-icon">
                  <Icon size={23} />
                </div>

                <ArrowUpRight size={19} />
              </div>

              <p>{item.title}</p>
              <h2>{item.value}</h2>
              <span>{item.note}</span>
            </div>
          );
        })}
      </div>

      {/* CHARTS */}
      <div className="dashboard-middle">

        {/* REVENUE CHART */}
        <div className="dashboard-panel collection-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span className="panel-kicker">FINANCIAL REPORT</span>
              <h2>Revenue Analytics</h2>
              <p>Your gym's collection over the last 7 months.</p>
            </div>

            <span className="chart-period">Last 7 Months</span>
          </div>

          <div className="dashboard-chart">
            {chartData.map((item, index) => {
              const barHeight =
                item.amount > 0
                  ? Math.max(
                      (item.amount / maxCollection) * 100,
                      4
                    )
                  : 0;

              return (
                <div
                  className="dashboard-chart-column"
                  key={index}
                >
                  <div className="dashboard-chart-bar-area">
                    {item.amount > 0 && (
                      <span className="chart-tooltip">
                        ₹{item.amount.toLocaleString("en-IN")}
                      </span>
                    )}

                    <div
                      className={`dashboard-chart-bar ${
                        item.amount === 0 ? "empty-bar" : ""
                      }`}
                      style={{ height: `${barHeight}%` }}
                    />
                  </div>

                  <span className="chart-month">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>

          {allPayments.length === 0 && (
            <p className="dashboard-chart-empty">
              No payment records available yet.
            </p>
          )}
        </div>

        {/* MEMBERSHIP STATUS */}
        <div className="dashboard-panel membership-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span className="panel-kicker">MEMBER REPORT</span>
              <h2>Membership Status</h2>
              <p>Current member overview.</p>
            </div>
          </div>

          <div className="membership-content">
            <div
              className="membership-donut"
              style={{
                background: totalMembers
                  ? `conic-gradient(
                      #ffad59 0% ${activePercent}%,
                      #666 ${activePercent}% ${
                        activePercent + expiredPercent
                      }%,
                      #d7d7d7 ${
                        activePercent + expiredPercent
                      }% 100%
                    )`
                  : "#444"
              }}
            >
              <div className="membership-donut-inner">
                <h2>{totalMembers}</h2>
                <p>Members</p>
              </div>
            </div>

            <div className="membership-legend">
              <div>
                <span className="legend-dot active-dot" />
                <p>Active</p>
                <b>{activeMembers}</b>
              </div>

              <div>
                <span className="legend-dot expired-dot" />
                <p>Expired</p>
                <b>{expiredMembers}</b>
              </div>

              <div>
                <span className="legend-dot pending-dot" />
                <p>Pending</p>
                <b>{pendingMembers}</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* WORKOUT GALLERY */}
      <section className="workout-section">
        <div className="workout-section-heading">
          <div>
            <span className="section-kicker">
              TRAIN SMARTER / LIVE STRONGER
            </span>

            <h2>Explore Workout Programs</h2>

            <p>
              Discover training styles to inspire your members.
            </p>
          </div>

          <span className="workout-heading-icon">
            <Dumbbell size={22} />
          </span>
        </div>

        <div className="workout-grid">
          <article className="workout-card workout-chest">
            <div className="workout-card-overlay" />
            <div className="workout-card-content">
              <span>01 / STRENGTH</span>
              <h3>Chest Workout</h3>
              <p>Build strength. Build confidence.</p>
              <b>Explore Training <ArrowRight size={15} /></b>
            </div>
          </article>

          <article className="workout-card workout-back">
            <div className="workout-card-overlay" />
            <div className="workout-card-content">
              <span>02 / STRENGTH</span>
              <h3>Back & Pull</h3>
              <p>Power through every rep.</p>
              <b>Explore Training <ArrowRight size={15} /></b>
            </div>
          </article>

          <article className="workout-card workout-legs">
            <div className="workout-card-overlay" />
            <div className="workout-card-content">
              <span>03 / PERFORMANCE</span>
              <h3>Leg Day</h3>
              <p>Strong foundations start here.</p>
              <b>Explore Training <ArrowRight size={15} /></b>
            </div>
          </article>

          <article className="workout-card workout-cardio">
            <div className="workout-card-overlay" />
            <div className="workout-card-content">
              <span>04 / ENDURANCE</span>
              <h3>Cardio & Fitness</h3>
              <p>Move better. Feel stronger.</p>
              <b>Explore Training <ArrowRight size={15} /></b>
            </div>
          </article>
        </div>
      </section>

      {/* RECENT RECORDS */}
      <div className="dashboard-bottom">

        {/* RECENT ADMISSIONS */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span className="panel-kicker">LATEST ACTIVITY</span>
              <h2>Recent Admissions</h2>
              <p>Members and their remaining membership.</p>
            </div>
          </div>

          {recentAdmissions.length > 0 ? (
            recentAdmissions.map((member) => {
              const days = getDaysRemaining(member);
              const status = getMembershipStatus(member);

              return (
                <div className="dashboard-record" key={member.id}>
                  <div className="dashboard-member-avatar">
                    {member.photo ? (
                      <img src={member.photo} alt={member.name} />
                    ) : (
                      member.name?.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="dashboard-record-info">
                    <h4>{member.name}</h4>

                    <p>
                      {member.id || "Member"} | Joined:{" "}
                      {formatDate(member.admissionDate)}
                    </p>

                    <div
                      className={`member-days-left ${
                        days === null
                          ? "days-unknown"
                          : days < 0
                          ? "days-expired"
                          : days <= 7
                          ? "days-warning"
                          : "days-active"
                      }`}
                    >
                      {days === null
                        ? "Expiry date not available"
                        : days < 0
                        ? `Expired ${Math.abs(days)} days ago`
                        : days === 0
                        ? "Expires Today"
                        : `${days} Days Membership Left`}
                    </div>
                  </div>

                  <span
                    className={`dashboard-status ${status.toLowerCase()}`}
                  >
                    {status}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="dashboard-empty">
              <Users size={35} />
              <h3>No Members Found</h3>
              <p>Add your first gym member.</p>
            </div>
          )}
        </div>

        {/* EXPIRING MEMBERS */}
        <div className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <span className="panel-kicker">ACTION REQUIRED</span>
              <h2>Membership Expiring Soon</h2>
              <p>Memberships expiring within 7 days.</p>
            </div>

            <AlertCircle size={21} color="#ffad59" />
          </div>

          {expiringMembers.length > 0 ? (
            expiringMembers.map((member) => {
              const days = getDaysRemaining(member);

              return (
                <div className="dashboard-record" key={member.id}>
                  <div className="dashboard-member-avatar">
                    {member.photo ? (
                      <img src={member.photo} alt={member.name} />
                    ) : (
                      member.name?.charAt(0).toUpperCase()
                    )}
                  </div>

                  <div className="dashboard-record-info">
                    <h4>{member.name}</h4>
                    <p>Expires: {formatDate(member.expiryDate)}</p>
                  </div>

                  <span className="expiry-badge">
                    {days === 0 ? "Today" : `${days} Days Left`}
                  </span>
                </div>
              );
            })
          ) : (
            <div className="dashboard-empty">
              <AlertCircle size={35} />
              <h3>No Expiring Memberships</h3>
              <p>No memberships expiring in the next 7 days.</p>
            </div>
          )}
        </div>
      </div>

      {/* FITNESS BANNER */}
      <section className="fitness-banner">
        <div className="fitness-banner-content">
          <span>SUPMER GYM / FITNESS CULTURE</span>
          <h2>
            Push Your Limits.
            <br />
            <strong>Become Stronger.</strong>
          </h2>
          <p>
            Great things never come from comfort zones.
          </p>
        </div>

        <div className="fitness-banner-icon">
          <Flame size={95} />
          <Activity size={40} />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;