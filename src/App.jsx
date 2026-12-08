// import React from "react";

// import {
//   BrowserRouter,
//   Routes,
//   Route
// } from "react-router-dom";

// import Layout from "./assets/components/Layout";

// import Dashboard from "./assets/pages/Dashboard";
// import Admissions from "./assets/pages/Admissions";
// import Members from "./assets/pages/Members";
// import Payments from "./assets/pages/Payments";
// import Expenses from "./assets/pages/Expenses";
// import Attendance from "./assets/pages/Attendance";
// import Trainers from "./assets/pages/Trainers";


// import "./App.css";

// function App() {

//   return (

//     <BrowserRouter>

    

//       <Routes>

//         <Route
//           path="/"
//           element={
//             <Layout>
//               <Dashboard />
//             </Layout>
//           }
//         />

//         <Route
//           path="/admissions"
//           element={
//             <Layout>
//               <Admissions />
//             </Layout>
//           }
//         />

//         <Route
//           path="/members"
//           element={
//             <Layout>
//               <Members />
//             </Layout>
//           }
//         />

//         <Route
//           path="/payments"
//           element={
//             <Layout>
//               <Payments />
//             </Layout>
//           }
//         />

//         <Route
//           path="/expenses"
//           element={
//             <Layout>
//               <Expenses />
//             </Layout>
//           }
//         />

//         <Route
//           path="/attendance"
//           element={
//             <Layout>
//               <Attendance />
//             </Layout>
//           }
//         />




//         <Route
//           path="/trainers"
//           element={
//             <Layout>
//               <Trainers />
//             </Layout>
//           }
//         />

//       </Routes>

//     </BrowserRouter>

//   );

// }

// export default App;



// // import Dashboard from "./assets/pages/Dashboard";
// // import Admissions from "./assets/pages/Admissions";
// // import Members from "./assets/pages/Members";
// // import Payments from "./assets/pages/Payments";
// // import Expenses from "./assets/pages/Expenses";
// // import Attendance from "./assets/pages/Attendance";
// // import Trainers from "./assets/pages/Trainers";
// // import MembershipPlans from "./assets/pages/MembershipPlans";

// // import "./App.css";

// // function App() {
// //   return (
// //     <Routes>

// //       {/* Dashboard */}
// //       <Route
// //         path="/"
// //         element={
// //           <Layout>
// //             <Dashboard />
// //           </Layout>
// //         }
// //       />

// //       {/* Admissions */}
// //       <Route
// //         path="/admissions"
// //         element={
// //           <Layout>
// //             <Admissions />
// //           </Layout>
// //         }
// //       />

// //       {/* Members */}
// //       <Route
// //         path="/members"
// //         element={
// //           <Layout>
// //             <Members />
// //           </Layout>
// //         }
// //       />

// //       {/* Payments */}
// //       <Route
// //         path="/payments"
// //         element={
// //           <Layout>
// //             <Payments />
// //           </Layout>
// //         }
// //       />

// //       {/* Expenses */}
// //       <Route
// //         path="/expenses"
// //         element={
// //           <Layout>
// //             <Expenses />
// //           </Layout>
// //         }
// //       />

// //       {/* Attendance */}
// //       <Route
// //         path="/attendance"
// //         element={
// //           <Layout>
// //             <Attendance />
// //           </Layout>
// //         }
// //       />

// //       {/* Trainers */}
// //       <Route
// //         path="/trainers"
// //         element={
// //           <Layout>
// //             <Trainers />
// //           </Layout>
// //         }
// //       />

// //       {/* Membership Plans */}
// //       <Route
// //         path="/membership-plans"
// //         element={
// //           <Layout>
// //             <MembershipPlans />
// //           </Layout>
// //         }
// //       />

// //       {/* 404 Page */}
// //       <Route
// //         path="*"
// //         element={
// //           <div style={{ padding: "50px", textAlign: "center" }}>
// //             <h1>404</h1>
// //             <h3>Page Not Found</h3>
// //           </div>
// //         }
// //       />

// //     </Routes>
// //   );
// // }

// // export default App;


























import React from "react";
import { Routes, Route } from "react-router-dom";

// Layout
import Layout from "./assets/components/Layout";

// Pages
import Dashboard from "./assets/pages/Dashboard";
import Admissions from "./assets/pages/Admissions";
import Members from "./assets/pages/Members";
import Payments from "./assets/pages/Payments";
import Expenses from "./assets/pages/Expenses";
import Attendance from "./assets/pages/Attendance";
import Trainers from "./assets/pages/Trainers";
import MembershipPlans from "./assets/pages/MembershipPlans";

import "./App.css";

function App() {
  return (
    <Routes>

      {/* Dashboard */}
      <Route
        path="/"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      {/* Admissions */}
      <Route
        path="/admissions"
        element={
          <Layout>
            <Admissions />
          </Layout>
        }
      />

      {/* Members */}
      <Route
        path="/members"
        element={
          <Layout>
            <Members />
          </Layout>
        }
      />

      {/* Payments */}
      <Route
        path="/payments"
        element={
          <Layout>
            <Payments />
          </Layout>
        }
      />

      {/* Expenses */}
      <Route
        path="/expenses"
        element={
          <Layout>
            <Expenses />
          </Layout>
        }
      />

      {/* Attendance */}
      <Route
        path="/attendance"
        element={
          <Layout>
            <Attendance />
          </Layout>
        }
      />

      {/* Trainers */}
      <Route
        path="/trainers"
        element={
          <Layout>
            <Trainers />
          </Layout>
        }
      />

      {/* Membership Plans */}
      <Route
        path="/membership-plans"
        element={
          <Layout>
            <MembershipPlans />
          </Layout>
        }
      />

      {/* 404 Page */}
      <Route
        path="*"
        element={
          <div style={{ padding: "50px", textAlign: "center" }}>
            <h1>404</h1>
            <h3>Page Not Found</h3>
          </div>
        }
      />

    </Routes>
  );
}

export default App;