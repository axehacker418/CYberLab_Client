import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../Services/api";

function Profile() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await API.get("/profile/me", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleImageUpload = async (e) => {
    const formData = new FormData();
    formData.append("profileImage", e.target.files[0]);

    try {
      const res = await API.put("/profile/image", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Profile image updated!");
      setProfile(res.data.profile);
    } catch (err) {
      console.error(err);
      alert("Error updating profile image");
    }
  };

  return (
    <div className="container py-5 mt-5">
      <div className="card shadow-lg border-primary border-3 rounded-4 mx-auto" style={{ maxWidth: "700px" }}>
        <div className="card-body text-center p-5">

          {/* Profile Image */}
          <div className="position-relative d-inline-block mb-4">
            <img
              src={profile?.profileImage?.url || "https://via.placeholder.com/150"}
              alt="Profile"
              className="rounded-circle border border-4 border-success shadow"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />

            {/* Upload Icon */}
            <label
              htmlFor="fileUpload"
              className="position-absolute bottom-0 end-0 bg-success text-white rounded-circle p-2 shadow-lg"
              style={{
                cursor: "pointer",
                fontSize: "22px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.3)";
                e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 0, 0, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 2px 5px rgba(0, 0, 0, 0.2)";
              }}
            >
              +
            </label>
            <input
              type="file"
              id="fileUpload"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: "none" }}
            />
          </div>

          {/* Profile Info */}
          <h3 className="fw-bold text-primary">{profile?.name}</h3>
          <p className="text-muted mb-3">{profile?.email}</p>

          <div className="d-flex justify-content-center gap-3 mt-3">
            <button
              className="btn btn-outline-success btn-lg"
              onClick={() => navigate("/Cpassword")}
            >
              Change Password
            </button>
          </div>
        </div>

        {/* Optional Footer */}
        <div className="card-footer text-center text-muted small">
          Last updated: {profile?.updatedAt ? new Date(profile.updatedAt).toLocaleDateString() : "-"}
        </div>
      </div>
    </div>
  );
}

export default Profile;
