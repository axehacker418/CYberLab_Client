// import React, { useState, Suspense, lazy } from "react";
// import { Link } from "react-router-dom";
// import Cyberlab from "./Cyberlab";
// import Lab from "../Manual/Lab";

// // 🔹 Dynamically load Lab & Manual components based on experiment number
// const loadExperimentModules = async (expNo) => {
//   try {
//     const [LabModule, ManualModule] = await Promise.all([
//       import(`../labs/Exp${expNo}Lab.jsx`),
//       import(`../Manual/Manual${expNo}.jsx`),
//     ]);
//     return {
//       lab: LabModule.default,
//       manual: ManualModule.default,
//     };
//   } catch (error) {
//     console.error(`❌ Failed to load experiment ${expNo}:`, error);
//     return null;
//   }
// };

// function Home() {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [showLab, setShowLab] = useState(false);
//   const [, setCurrentExperiment] = useState(null);
//   const [ExperimentComponents, setExperimentComponents] = useState(null);

//   // 🧪 Triggered when “Perform in Lab” is clicked
//   const handleOpenLab = async (expNo) => {
//     const modules = await loadExperimentModules(expNo);
//     if (modules) {
//       setExperimentComponents(modules);
//       setCurrentExperiment(expNo);
//       setShowLab(true);
//     } else {
//       alert("Experiment files not found or failed to load!");
//     }
//   };

//   const handleCloseLab = () => {
//     setShowLab(false);
//     setCurrentExperiment(null);
//     setExperimentComponents(null);
//   };

//   // ⚙️ Renders dynamic Lab + Manual content
//   const renderLabContent = () => {
//     if (!ExperimentComponents) return null;
//     const { lab: ExpLab, manual: Manual } = ExperimentComponents;
//     const ExpLabComponent = lazy(() => Promise.resolve({ default: ExpLab }));
//     const ManualComponent = lazy(() => Promise.resolve({ default: Manual }));

//     return (
//       <Suspense
//         fallback={
//           <div
//             className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light"
//             style={{ transition: "0.3s ease" }}
//           >
//             <div
//               className="spinner-border text-primary mb-3"
//               style={{ width: "3rem", height: "3rem" }}
//               role="status"
//             ></div>
//             <h5 className="text-muted">Loading Lab Environment...</h5>
//           </div>
//         }
//       >
//         <Lab
//           experiment={<ExpLabComponent />}
//           manual={<ManualComponent />}
//           onClose={handleCloseLab}
//         />
//       </Suspense>
//     );
//   };

//   return (
//     <>
//       {/* 🌟 Hero Section */}
//       <section
//         className={`hero position-relative text-white text-center d-flex align-items-center justify-content-center ${
//           showLab ? "d-none" : ""
//         }`}
//         style={{
//           backgroundImage:
//             "url('https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg')",
//           height: "100vh",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           transition: "opacity 0.5s ease",
//         }}
//       >
//         <div
//           className="position-absolute top-0 start-0 w-100 h-100"
//           style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
//         ></div>

//         <div className="position-relative text-center px-3" style={{ zIndex: 2 }}>
//           <h1 className="display-3 fw-bold mb-3">
//             🧪 Virtual Forensics Laboratory
//           </h1>
//           <p className="lead mb-4 text-light">
//             A secure environment for digital investigation and cyber forensics
//             learning.
//           </p>

//           {!user ? (
//             <Link
//               to="/login"
//               className="btn btn-lg btn-primary px-4 py-2 shadow"
//             >
//               Get Started 
//             </Link>
//           ) : (
//             <Link
//               to="#"
//               className="btn btn-lg btn-success px-4 py-2 shadow"
//             >
//               Go to Dashboard ⚡
//             </Link>
//           )}
//         </div>
//       </section>

//       {/* 💡 About Section */}
//       {!showLab && (
//         <section className="py-5 bg-light text-center fade-in">
//           <div className="container">
//             <h2 className="fw-bold text-primary mb-3">
//               Empowering Digital Investigators
//             </h2>
//             <p
//               className="text-muted mx-auto"
//               style={{ maxWidth: "700px", lineHeight: "1.7" }}
//             >
//               The Virtual Forensics Lab provides a hands-on simulation platform
//               for students and professionals to practice cyber forensic
//               techniques, analyze evidence, and enhance investigative skills —
//               all in a secure, guided environment.
//             </p>
//           </div>
//         </section>
//       )}

//       {/* ✅ CyberLab Section */}
//       {user && !showLab && (
//         <div className="container my-5 fade-in">
//           <br />
//           <Cyberlab onPerform={handleOpenLab} />
//         </div>
//       )}

//       {/* 🧪 Lab Section */}
//       {showLab && (
//         <div className="fade-in" style={{ transition: "0.4s ease-in-out" }}>
//           {renderLabContent()}
//         </div>
//       )}
//     </>
//   );
// }

// export default Home;






import React, { useState, Suspense, lazy, useEffect } from "react";
import { Link } from "react-router-dom";
import Cyberlab from "./Cyberlab";
import Lab from "../Manual/Lab";
import linuxHero from "./linux_page.jpg"; // 🖼️ Local hero image
import logo from "./logo.jpg"; // 🔹 Logo for About section

// 🔹 Dynamically load Lab & Manual components based on experiment number
const loadExperimentModules = async (expNo) => {
  try {
    const [LabModule, ManualModule] = await Promise.all([
      import(`../labs/Exp${expNo}Lab.jsx`),
      import(`../Manual/Manual${expNo}.jsx`),
    ]);
    return {
      lab: LabModule.default,
      manual: ManualModule.default,
    };
  } catch (error) {
    console.error(`❌ Failed to load experiment ${expNo}:`, error);
    return null;
  }
};

function Home({ showAboutFromFooter = false, onAboutClose = () => {} }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const [showLab, setShowLab] = useState(false);
  const [, setCurrentExperiment] = useState(null);
  const [ExperimentComponents, setExperimentComponents] = useState(null);
  const [showAbout, setShowAbout] = useState(false); // 👈 About visibility

  // 🧪 Load Lab dynamically
  const handleOpenLab = async (expNo) => {
    const modules = await loadExperimentModules(expNo);
    if (modules) {
      setExperimentComponents(modules);
      setCurrentExperiment(expNo);
      setShowLab(true);
    } else {
      alert("Experiment files not found or failed to load!");
    }
  };

  const handleCloseLab = () => {
    setShowLab(false);
    setCurrentExperiment(null);
    setExperimentComponents(null);
  };

  // 🧩 Render dynamic Lab content
  const renderLabContent = () => {
    if (!ExperimentComponents) return null;
    const { lab: ExpLab, manual: Manual } = ExperimentComponents;
    const ExpLabComponent = lazy(() => Promise.resolve({ default: ExpLab }));
    const ManualComponent = lazy(() => Promise.resolve({ default: Manual }));

    return (
      <Suspense
        fallback={
          <div
            className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light"
            style={{ transition: "0.3s ease" }}
          >
            <div
              className="spinner-border text-primary mb-3"
              style={{ width: "3rem", height: "3rem" }}
              role="status"
            ></div>
            <h5 className="text-muted">Loading Lab Environment...</h5>
          </div>
        }
      >
        <Lab
          experiment={<ExpLabComponent />}
          manual={<ManualComponent />}
          onClose={handleCloseLab}
        />
      </Suspense>
    );
  };

  // 🔽 Scroll to CyberLab section
  const scrollToLabSection = () => {
    const labSection = document.getElementById("cyberlab-section");
    if (labSection) labSection.scrollIntoView({ behavior: "smooth" });
  };

  // 🧭 Handle About section trigger from Footer
  useEffect(() => {
    if (showAboutFromFooter) {
      setShowAbout(true);
      setTimeout(() => {
        const aboutSection = document.getElementById("about-section");
        if (aboutSection) aboutSection.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }, [showAboutFromFooter]);

  return (
    <>
      {/* 🌟 Hero Section */}
      <section
        className={`hero position-relative text-white text-center d-flex align-items-center justify-content-center ${
          showLab ? "d-none" : ""
        }`}
        style={{
          backgroundImage: `url(${linuxHero})`,
          height: "100vh",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transition: "opacity 0.5s ease",
        }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
        ></div>

        <div className="position-relative text-center px-3" style={{ zIndex: 2 }}>
          <h1 className="display-3 fw-bold mb-3">
            🧠 CYberLAB – Linux Forensics Simulation
          </h1>
          <p className="lead mb-4 text-light">
            Explore, analyze, and simulate real-world Linux forensic scenarios
            in a secure virtual lab environment.
          </p>

          {!user ? (
            <Link
              to="/login"
              className="btn btn-lg btn-primary px-4 py-2 shadow"
            >
              Get Started
            </Link>
          ) : (
            <button
              onClick={scrollToLabSection}
              className="btn btn-lg btn-success px-4 py-2 shadow"
            >
              Go to Labs ⚙️
            </button>
          )}
        </div>
      </section>

      {/* 💡 Info Section */}
      {!showLab && (
        <section className="py-5 bg-light text-center fade-in">
          <div className="container">
            <h2 className="fw-bold text-primary mb-3">
              Master Linux Forensics with CYberLAB
            </h2>
            <p
              className="text-muted mx-auto"
              style={{ maxWidth: "700px", lineHeight: "1.7" }}
            >
              CYberLAB provides an interactive Linux Forensics simulation
              platform for learners and professionals to practice evidence
              acquisition, data analysis, and digital investigation skills —
              all within a safe and realistic virtual environment.
            </p>
          </div>
        </section>
      )}

      {/* ✅ CyberLab Section */}
      {user && !showLab && (
        <div
          id="cyberlab-section"
          className="container my-5 fade-in"
          style={{ scrollMarginTop: "80px" }}
        >
          <br />
          <Cyberlab onPerform={handleOpenLab} />
        </div>
      )}

      {/* 🧾 About Section (Triggered externally) */}
      {showAbout && !showLab && (
        <section
          id="about-section"
          className="d-flex justify-content-center align-items-center py-5 bg-white fade-in"
          style={{
            minHeight: "80vh",
            transition: "0.5s ease",
          }}
        >
          <div
            className="card shadow-lg border border-primary position-relative"
            style={{
              maxWidth: "900px",
              width: "100%",
              padding: "2rem",
              borderRadius: "15px",
              backgroundColor: "#ffffff",
            }}
          >
            {/* ❌ Close Button */}
            <button
              onClick={() => {
                setShowAbout(false);
                onAboutClose();
              }}
              className="btn btn-outline-danger position-absolute top-0 end-0 m-3"
              style={{
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                fontWeight: "bold",
              }}
            >
              ✕
            </button>

            <h2 className="text-center mb-5 fw-bold text-primary">About CYberLAB</h2>

            <div className="row align-items-center">
              {/* Logo Section */}
              <div className="col-md-4 text-center mb-4 mb-md-0">
                <img
                  src={logo}
                  alt="CYberLAB Logo"
                  className="img-fluid"
                  style={{
                    width: "200px",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "50%",
                    border: "5px solid #0d6efd",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                />
              </div>

              {/* Description Section */}
              <div className="col-md-8">
                <h4 className="fw-bold mb-3 text-dark">Our Mission</h4>
                <p
                  style={{
                    textAlign: "justify",
                    fontSize: "1.1rem",
                    lineHeight: "1.6",
                  }}
                >
                  CYberLAB is a next-generation platform dedicated to teaching
                  and simulating <strong>Linux-based Digital Forensics</strong>.
                  It helps learners and professionals gain hands-on experience in
                  evidence analysis, system investigation, and real-world forensic
                  case studies — all in a secure, guided environment.
                </p>

                <h5 className="fw-bold mt-4 text-dark">Our Vision</h5>
                <p
                  style={{
                    textAlign: "justify",
                    fontSize: "1.1rem",
                    lineHeight: "1.6",
                  }}
                >
                  We aim to make cybersecurity and forensics education practical
                  and engaging. CYberLAB bridges the gap between theory and
                  investigation through simulation, automation, and real-case
                  emulation tools.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 🧪 Lab Section */}
      {showLab && (
        <div className="fade-in" style={{ transition: "0.4s ease-in-out" }}>
          {renderLabContent()}
        </div>
      )}
    </>
  );
}

export default Home;
