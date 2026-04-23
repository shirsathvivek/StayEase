import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./TenantDashboard.css";

function TenantDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    // Role check (TENANT = 3)
    if (!user || user.role.id !== 3) {
      navigate("/login");
    }
  }, [navigate]);

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="tenant-bg">
      {/* Header */}
      <div className="tenant-header">
        <h2>🏠 StayEase Tenant Panel</h2>
        <p>Welcome, <b>{user?.fullName}</b></p>
      </div>

      {/* Cards */}
      <div className="tenant-grid">
        <div className="tenant-card" onClick={() => navigate("/tenant/find-pg")}>
          🔍
          <h4>Find PG</h4>
          <p>Search nearby PGs</p>
        </div>

        <div className="tenant-card" onClick={() => navigate("/tenant/bookings")}>
          📄
          <h4>My Bookings</h4>
          <p>Check booking status</p>
        </div>

        <div className="tenant-card" onClick={() => navigate("/tenant/profile")}>
          👤
          <h4>My Profile</h4>
          <p>View & edit details</p>
        </div>
      </div>

      {/* Logout */}
      <div className="logout-box">
        <button
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default TenantDashboard;