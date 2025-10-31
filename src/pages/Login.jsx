// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../Services/api";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/login", { email, password });
//       localStorage.setItem("user", JSON.stringify(res.data));

//       if (res.data.message === "Login Successfully!"){
//         alert("Login Successfully!");
//         navigate("/");
//       }
//     } catch (error) {
//       console.log(error);
//       alert("Something went Wrong");
//     }
//   };

//   return (
//     <div
//       className="container d-flex justify-content-center align-items-center"
//       style={{ minHeight: "100vh" }}
//     >
//       <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
//         <h2 className="text-center mb-4">Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div className="mb-3">
//             <label className="form-label">Email address</label>
//             <input
//               type="email"
//               className="form-control"
//               placeholder="Enter Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button type="submit" className="btn btn-primary w-100">
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState("login"); // login | forgot | otp
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  // ================= LOGIN =================
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/login", { email, password });
      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.message === "Login Successfully!") {
        alert("Login Successfully!");
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong during login");
    }
  };

  // ================= FORGOT PASSWORD =================
  const handleForgotPassword = async () => {
    try {
      await API.post("/forgot-password", { email });
      alert("OTP sent to your email");
      setStep("otp");
    } catch (error) {
      console.error(error);
      alert("Error sending OTP");
    }
  };

  // ================= RESET PASSWORD =================
  const handleResetPassword = async () => {
    try {
      const res = await API.post("/reset-password", { email, otp, newPassword });
      alert(res.data.message);
      // reset fields
      setOtp("");
      setNewPassword("");
      setStep("login");
    } catch (err) {
      const error = err.response?.data;

      if (error?.type === "otp_expired") {
        alert("OTP expired! Please request a new one.");
        setOtp("");
        setNewPassword("");
        setStep("forgot"); // redirect user back to forgot password
      } else if (error?.type === "otp_invalid") {
        alert("Invalid OTP. Please try again.");
      } else {
        alert(error?.message || "Something went wrong. Try again later.");
      }
    }
  };

  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px" }}>
        {/* ========== LOGIN FORM ========== */}
        {step === "login" && (
          <>
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Login
              </button>
            </form>
            <p
              className="mt-3 text-center text-decoration-underline"
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() => setStep("forgot")}
            >
              Forgot Password?
            </p>
          </>
        )}

        {/* ========== FORGOT PASSWORD ========== */}
        {step === "forgot" && (
          <>
            <h2 className="text-center mb-4">Forgot Password</h2>
            <div className="mb-3">
              <label className="form-label">Enter your email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              onClick={handleForgotPassword}
              className="btn btn-warning w-100"
            >
              Send OTP
            </button>
            <p
              className="mt-3 text-center text-decoration-underline"
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() => setStep("login")}
            >
              Back to Login
            </p>
          </>
        )}

        {/* ========== RESET PASSWORD (OTP) ========== */}
        {step === "otp" && (
          <>
            <h2 className="text-center mb-4">Reset Password</h2>
            <div className="mb-3">
              <label className="form-label">Enter OTP</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">New Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <button
              onClick={handleResetPassword}
              className="btn btn-success w-100"
            >
              Reset Password
            </button>

            <p
              className="mt-3 text-center text-decoration-underline"
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() => setStep("forgot")}
            >
              Resend OTP
            </p>
            <p
              className="mt-2 text-center text-decoration-underline"
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() => setStep("login")}
            >
              Back to Login
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
