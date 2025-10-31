// import React, { useEffect, useState } from "react";
// import API from "../Services/api";

// const Cyberlab = ({ onPerform }) => {
//   const [experiments, setExperiments] = useState([]);

//   useEffect(() => {
//     fetchExperiments();
//   }, []);

//   const fetchExperiments = async () => {
//     try {
//       const res = await API.get("/fetchexp");
//       const reversed = res.data.reverse();
//       setExperiments(reversed);
//     } catch (err) {
//       console.error("Error fetching experiments:", err);
//       alert("Failed to fetch experiments. Please try again later.");
//     }
//   };

//   return (
//     <div className="container py-5">
//       <h2 className="text-center fw-bold mb-4 text-primary">
//         ⚗️ CyberLab Experiments
//       </h2>

//       <div className="row justify-content-center g-4">
//         {experiments.map((exp) => (
//           <div className="col-md-4 col-sm-8" key={exp._id}>
//             <div
//               className="card border-0 shadow-lg h-100"
//               style={{
//                 borderRadius: "20px",
//                 background: "linear-gradient(180deg, #ffffff, #f8f9fa)",
//               }}
//             >
//               {exp.expImage?.url ? (
//                 <img
//                   src={exp.expImage.url}
//                   alt="Experiment"
//                   className="card-img-top"
//                   style={{
//                     height: "200px",
//                     objectFit: "cover",
//                     borderTopLeftRadius: "20px",
//                     borderTopRightRadius: "20px",
//                   }}
//                 />
//               ) : (
//                 <div
//                   className="bg-light d-flex align-items-center justify-content-center"
//                   style={{
//                     height: "200px",
//                     borderTopLeftRadius: "20px",
//                     borderTopRightRadius: "20px",
//                   }}
//                 >
//                   <span className="text-muted">No Image</span>
//                 </div>
//               )}

//               <div className="card-body text-center">
//                 {exp.icon?.url && (
//                   <img
//                     src={exp.icon.url}
//                     alt="icon"
//                     className="rounded-circle border mb-3 shadow-sm"
//                     width="60"
//                     height="60"
//                   />
//                 )}
//                 <h5 className="fw-semibold text-dark">
//                   Experiment #{exp.expNo}
//                 </h5>
//                 <p className="text-muted small">{exp.description}</p>
//                 <p className="small text-secondary">
//                   <i className="bi bi-calendar-event"></i>{" "}
//                   {new Date(exp.date).toLocaleDateString()}
//                 </p>

//                 <div className="d-flex flex-column gap-2 mt-3">
//                   <button
//                     className="btn btn-primary fw-semibold rounded-pill shadow-sm py-2 d-flex align-items-center justify-content-center gap-2"
//                     onClick={() => onPerform(exp.expNo)}
//                   >
//                     <i className="bi bi-flask-fill"></i> Perform in Lab
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Cyberlab;


import React, { useEffect, useState } from "react";
import API from "../Services/api";

const Cyberlab = ({ onPerform }) => {
  const [experiments, setExperiments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiments();
  }, []);

  const fetchExperiments = async () => {
    try {
      const res = await API.get("/fetchexp");
      const reversed = res.data.reverse();
      setExperiments(reversed);
    } catch (err) {
      console.error("Error fetching experiments:", err);
      alert("Failed to fetch experiments. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Loading experiments...</p>
      </div>
    );
  }

  if (experiments.length === 0) {
    return (
      <div className="text-center py-5">
        <h5 className="text-muted">No experiments available yet.</h5>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4 text-primary">
        ⚗️ CyberLab Experiments
      </h2>

      <div className="row justify-content-center g-4">
        {experiments.map((exp) => (
          <div className="col-md-4 col-sm-8" key={exp._id}>
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
                background: "linear-gradient(180deg, #ffffff, #f8f9fa)",
                transition: "transform 0.2s ease-in-out",
              }}
            >
              {/* Experiment image */}
              {exp.expImage?.url ? (
                <img
                  src={exp.expImage.url}
                  alt={`Experiment ${exp.expNo}`}
                  className="card-img-top"
                  style={{
                    height: "200px",
                    objectFit: "cover",
                    borderTopLeftRadius: "20px",
                    borderTopRightRadius: "20px",
                  }}
                />
              ) : (
                <div
                  className="bg-light d-flex align-items-center justify-content-center"
                  style={{
                    height: "200px",
                    borderTopLeftRadius: "20px",
                    borderTopRightRadius: "20px",
                  }}
                >
                  <span className="text-muted">No Image</span>
                </div>
              )}

              <div className="card-body text-center">
                {/* Experiment icon */}
                {exp.icon?.url && (
                  <img
                    src={exp.icon.url}
                    alt="icon"
                    className="rounded-circle border mb-3 shadow-sm"
                    width="60"
                    height="60"
                  />
                )}

                <h5 className="fw-semibold text-dark">
                  Experiment #{exp.expNo}
                </h5>
                <p className="text-muted small">{exp.description}</p>
                <p className="small text-secondary">
                  <i className="bi bi-calendar-event"></i>{" "}
                  {new Date(exp.date).toLocaleDateString()}
                </p>

                {/* Perform button */}
                <div className="d-flex flex-column gap-2 mt-3">
                  <button
                    className="btn btn-primary fw-semibold rounded-pill shadow-sm py-2 d-flex align-items-center justify-content-center gap-2"
                    onClick={() => onPerform(exp.expNo)}
                    disabled={!exp.expNo}
                  >
                    <i className="bi bi-flask-fill"></i> Perform in Lab
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cyberlab;
