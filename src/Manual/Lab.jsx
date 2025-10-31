// import React from "react";

// const Lab = () => {
//   return (
//     <div
//       className="container-fluid"
//       style={{
//         height: "100vh",
//         overflow: "hidden",
//         backgroundColor: "#f8f9fa",
//       }}
//     >
//       <div className="row h-100">
//         {/* 🧪 Lab Section (Main Area) */}
//         <div
//           className="col-lg-8 col-md-7 col-sm-12 p-4 d-flex flex-column"
//           style={{
//             backgroundColor: "#ffffff",
//             borderRight: "2px solid #e0e0e0",
//             height: "100%",
//           }}
//         >
//           <h4 className="fw-bold text-primary mb-3">🧪 Lab Environment</h4>

//           {/* 🧠 Place your actual lab/terminal/component here */}
//           <div
//             className="flex-grow-1 rounded shadow-sm"
//             style={{
//               backgroundColor: "#1e1e1e",
//               color: "#fff",
//               padding: "1rem",
//               overflowY: "auto",
//             }}
//           >
//             <p className="text-success mb-0">
//               Placeholder: Add your lab content here (terminal, code editor, etc.)
//             </p>
//           </div>
//         </div>

//         {/* 📘 Manual Sidebar */}
//         <div
//           className="col-lg-4 col-md-5 col-sm-12 p-4 d-flex flex-column"
//           style={{
//             backgroundColor: "#f1f3f5",
//             height: "100%",
//             overflowY: "auto",
//           }}
//         >
//           <h5 className="fw-bold text-secondary mb-3">📘 Experiment Manual</h5>

//           {/* 📄 Place your manual component/content here */}
//           <div
//             className="bg-white rounded shadow-sm p-3 flex-grow-1"
//             style={{
//               overflowY: "auto",
//             }}
//           >
//             <p className="text-muted mb-0">
//               Placeholder: Add your manual instructions or component here.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Lab;



// import React from "react";

// const Lab = ({ experiment, manual, onClose }) => {
//   return (
//     <div
//       className="container-fluid position-relative"
//       style={{
//         height: "100vh",
//         overflow: "hidden",
//         backgroundColor: "#f8f9fa",
//       }}
//     >
//       {/* 🔴 Exit / Close Button — always visible in top-right */}
//       <div
//         className="position-fixed top-0 end-0 m-3"
//         style={{
//           zIndex: 1050,
//         }}
//       >
//         <button
//           onClick={onClose}
//           className="btn btn-danger fw-semibold rounded-pill shadow-sm px-3 py-2 d-flex align-items-center gap-2"
//         >
//           <i className="bi bi-x-circle"></i>
//           Close Lab
//         </button>
//       </div>

//       <div className="row h-100">
//         {/* 🧪 Lab Section (Main Area) */}
//         <div
//           className="col-lg-8 col-md-7 col-sm-12 p-4 d-flex flex-column"
//           style={{
//             backgroundColor: "#ffffff",
//             borderRight: "2px solid #e0e0e0",
//             height: "100%",
//           }}
//         >
//           <h4 className="fw-bold text-primary mb-3">🧪 Lab Environment</h4>

//           {/* 🧠 Render actual experiment content */}
//           <div
//             className="flex-grow-1 rounded shadow-sm"
//             style={{
//               backgroundColor: "#1e1e1e",
//               color: "#fff",
//               padding: "1rem",
//               overflowY: "auto",
//             }}
//           >
//             {experiment ? (
//               experiment
//             ) : (
//               <p className="text-success mb-0">
//                 Placeholder: Add your lab content here (terminal, code editor,
//                 etc.)
//               </p>
//             )}
//           </div>
//         </div>

//         {/* 📘 Manual Sidebar */}
//         <div
//           className="col-lg-4 col-md-5 col-sm-12 p-4 d-flex flex-column"
//           style={{
//             backgroundColor: "#f1f3f5",
//             height: "100%",
//             overflowY: "auto",
//           }}
//         >
//           <h5 className="fw-bold text-secondary mb-3">📘 Experiment Manual</h5>

//           {/* 📄 Render actual manual content */}
//           <div
//             className="bg-white rounded shadow-sm p-3 flex-grow-1"
//             style={{
//               overflowY: "auto",
//             }}
//           >
//             {manual ? (
//               manual
//             ) : (
//               <p className="text-muted mb-0">
//                 Placeholder: Add your manual instructions or component here.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Lab;

// import React from "react";

// const Lab = ({ experiment, manual, onClose }) => {
//   return (
//     <div
//       className="container-fluid position-relative py-4"
//       style={{
//         minHeight: "calc(100vh - 140px)", // Adjust this value to match your header + footer combined height
//         backgroundColor: "#f8f9fa",
//         overflow: "hidden",
//         marginTop: "80px", // gives breathing room below header
//         marginBottom: "60px", // keeps lab above footer
//         borderRadius: "10px",
//       }}
//     >
//       <div
//         className="row h-100 position-relative shadow-lg rounded"
//         style={{
//           overflow: "hidden",
//           backgroundColor: "#ffffff",
//         }}
//       >
//         {/* 🧪 Left: Lab Section */}
//         <div
//           className="col-lg-8 col-md-7 col-sm-12 p-4 d-flex flex-column position-relative"
//           style={{
//             borderRight: "2px solid #e0e0e0",
//             height: "auto",
//             maxHeight: "calc(100vh - 180px)", // stay within visible area
//           }}
//         >
//           {/* 🔴 Close Button */}
//           <div
//             className="position-absolute top-0 end-0 mt-3 me-3"
//             style={{ zIndex: 10 }}
//           >
//             <button
//               onClick={onClose}
//               className="btn btn-danger fw-semibold rounded-pill shadow-sm px-3 py-2 d-flex align-items-center gap-2"
//             >
//               <i className="bi bi-x-circle"></i> Close Lab
//             </button>
//           </div>

//           <h4 className="fw-bold text-primary mb-3 mt-5">
//             🧪 Lab Environment
//           </h4>

//           <div
//             className="flex-grow-1 rounded shadow-sm"
//             style={{
//               backgroundColor: "#1e1e1e",
//               color: "#fff",
//               padding: "1rem",
//               overflowY: "auto",
//               borderRadius: "8px",
//             }}
//           >
//             {experiment ? (
//               experiment
//             ) : (
//               <p className="text-success mb-0">
//                 Placeholder: Add your lab content here (terminal, code editor,
//                 etc.)
//               </p>
//             )}
//           </div>
//         </div>

//         {/* 📘 Right: Manual Sidebar */}
//         <div
//           className="col-lg-4 col-md-5 col-sm-12 p-4 d-flex flex-column"
//           style={{
//             backgroundColor: "#f1f3f5",
//             height: "auto",
//             maxHeight: "calc(100vh - 180px)",
//             overflowY: "auto",
//           }}
//         >
//           <h5 className="fw-bold text-secondary mb-3">
//             📘 Experiment Manual
//           </h5>

//           <div
//             className="bg-white rounded shadow-sm p-3 flex-grow-1"
//             style={{
//               overflowY: "auto",
//               borderRadius: "8px",
//             }}
//           >
//             {manual ? (
//               manual
//             ) : (
//               <p className="text-muted mb-0">
//                 Placeholder: Add your manual instructions or component here.
//               </p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Lab;

import React from "react";

const Lab = ({ experiment, manual, onClose }) => {
  return (
    <div
      className="container-fluid position-relative py-5 px-3"
      style={{
        backgroundColor: "#f0f2f5",
        minHeight: "100vh",
      }}
    >
      <div
        className="mx-auto shadow-sm border rounded-4 overflow-hidden"
        style={{
          maxWidth: "1400px",
          backgroundColor: "#ffffff",
        }}
      >
        {/* 🔴 Header with Close Button */}
        <div
          className="d-flex justify-content-between align-items-center border-bottom px-4 py-3 bg-white"
          style={{ position: "sticky", top: 0, zIndex: 10 }}
        >
          <h4 className="fw-bold text-primary mb-0">🧪 Virtual Lab Workspace</h4>
          <button
            onClick={onClose}
            className="btn btn-danger fw-semibold rounded-pill shadow-sm px-3 py-2 d-flex align-items-center gap-2"
          >
            <i className="bi bi-x-circle"></i> Close Lab
          </button>
        </div>

        {/* 🧠 Main Workspace Row */}
        <div className="row g-0">
          {/* Left: Lab Area */}
          <div
            className="col-lg-8 col-md-7 col-sm-12 p-4 d-flex flex-column"
            style={{
              backgroundColor: "#fafafa",
              borderRight: "1px solid #dee2e6",
            }}
          >
            <h5 className="fw-semibold text-dark mb-3">🧠 Lab Environment</h5>

            <div
              className="flex-grow-1 rounded-3"
              style={{
                backgroundColor: "#1e1e1e",
                color: "#fff",
                padding: "1rem",
                overflow: "visible", // ✅ terminal shows fully
                minHeight: "600px",
              }}
            >
              {experiment ? (
                experiment
              ) : (
                <p className="text-success mb-0">
                  Placeholder: Add your lab content here (terminal, code editor,
                  etc.)
                </p>
              )}
            </div>
          </div>

          {/* Right: Manual Area */}
          <div
            className="col-lg-4 col-md-5 col-sm-12 p-4 d-flex flex-column"
            style={{
              backgroundColor: "#fafafa",
            }}
          >
            <h5 className="fw-semibold text-dark mb-3">
              📘 Experiment Manual
            </h5>

            <div
              className="bg-white border rounded-3 shadow-sm p-3 flex-grow-1"
              style={{
                minHeight: "400px",
                overflowY: "auto",
              }}
            >
              {manual ? (
                manual
              ) : (
                <p className="text-muted mb-0">
                  Placeholder: Add your manual instructions or component here.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lab;
