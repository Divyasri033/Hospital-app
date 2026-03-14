
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaPlus } from "react-icons/fa";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const Profile = () => {

  const [user, setUser] = useState(null);
  const [fullUserProfile, setFullUserProfile] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState(null);
  const [actionId, setActionId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

    if (!loggedUser) {
      navigate("/login");
      return;
    }

    setUser(loggedUser);

    fetchProfile();
    fetchAppointments();

  }, [navigate]);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile");
      setFullUserProfile(res.data);
    } catch (err) {
      setError("Failed to load profile");
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/myAppointments");
      setAppointments(res.data);
    } catch (err) {
      setError("Failed to fetch appointments");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  // EXPORT EXCEL
  const exportAppointments = async () => {
    try {
      const response = await api.get("/exportAppointments", {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", "appointments.xlsx");

      document.body.appendChild(link);
      link.click();

    } catch (err) {
      alert("Failed to export appointments");
    }
  };

  const acceptAppointment = async (id) => {
    setActionId(id);
    await api.put(`/acceptAppointment/${id}`);
    fetchAppointments();
    setActionId(null);
  };

  const completeAppointment = async (id) => {
    setActionId(id);
    await api.put(`/completeAppointment/${id}`);
    fetchAppointments();
    setActionId(null);
  };

  const cancelAppointment = async (id) => {
    setActionId(id);
    await api.put(`/cancelAppointment/${id}`);
    fetchAppointments();
    setActionId(null);
  };

  if (!user && !error) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (

    <div style={pageContainer}>

      {fullUserProfile && (

        <div style={profileCard}>

          <h2>My Profile</h2>

          <div style={profileGrid}>

            <ProfileItem label="Name" value={fullUserProfile.name} />
            <ProfileItem label="Email" value={fullUserProfile.email} />
            <ProfileItem label="Phone" value={fullUserProfile.phone || "Not provided"} />

            {fullUserProfile.role === "patient" ? (
              <>
                <ProfileItem label="City" value={fullUserProfile.city || "Not provided"} />
                <ProfileItem label="Gender" value={fullUserProfile.gender || "Not provided"} />
              </>
            ) : (
              <>
                <ProfileItem label="Specialization" value={fullUserProfile.specialization} />
                <ProfileItem label="Workplace" value={fullUserProfile.work} />
              </>
            )}

          </div>

        </div>

      )}

      <div style={headerRow}>

        <h2>Appointments</h2>

        <div style={{display:"flex", gap:"10px"}}>

          {user.role === "doctor" && (
            <button onClick={exportAppointments} style={excelBtn}>
              <FaPlus /> Export
            </button>
          )}

          <button onClick={handleLogout} style={logoutBtn}>
            Logout
          </button>

        </div>

      </div>

      {appointments.length === 0 && <p>No appointments found</p>}

      {appointments.map((app) => (

        <div key={app._id} style={appointmentCard}>

          <div style={appointmentGrid}>

            {user.role === "patient" ? (
              <>
                <Info label="Doctor" value={app.doctorId?.name || "Not assigned"} />
                <Info label="Date" value={new Date(app.date).toLocaleString()} />
                <Info label="City" value={app.city} />
                <Info label="Concern" value={app.concern} />
                <StatusBadge status={app.status} />

                {app.status === "requested" && (
                  <button
                    onClick={() => cancelAppointment(app._id)}
                    disabled={actionId === app._id}
                    style={cancelBtn}
                  >
                    {actionId === app._id ? "Cancelling..." : "Cancel"}
                  </button>
                )}
              </>
            ) : (
              <>
                <Info label="Patient" value={app.userId?.name} />
                <Info label="Date" value={new Date(app.date).toLocaleString()} />
                <Info label="City" value={app.city} />
                <Info label="Concern" value={app.concern} />
                <StatusBadge status={app.status} />

                {app.status === "requested" && (
                  <button
                    onClick={() => acceptAppointment(app._id)}
                    disabled={actionId === app._id}
                    style={actionBtn}
                  >
                    {actionId === app._id ? "Accepting..." : "Accept"}
                  </button>
                )}

                {app.status === "assigned" && (
                  <button
                    onClick={() => completeAppointment(app._id)}
                    disabled={actionId === app._id}
                    style={actionBtn}
                  >
                    {actionId === app._id ? "Completing..." : "Complete"}
                  </button>
                )}
              </>
            )}

          </div>

        </div>

      ))}

    </div>

  );
};

const ProfileItem = ({label,value}) => (
  <div>
    <strong>{label}</strong>
    <p>{value}</p>
  </div>
);

const Info = ({label,value}) => (
  <div>
    <strong>{label}</strong>
    <p>{value}</p>
  </div>
);

const StatusBadge = ({status}) => {

  const colors = {
    requested:"#f59e0b",
    assigned:"#0ea5e9",
    completed:"#22c55e",
    cancelled:"#ef4444"
  };

  return (
    <span style={{
      background:colors[status] || "#999",
      color:"white",
      padding:"5px 12px",
      borderRadius:"20px",
      fontSize:"12px"
    }}>
      {status}
    </span>
  );
};

const pageContainer = {
  padding:"40px",
  maxWidth:"1000px",
  margin:"auto",
  background:"#f8fafc",
  minHeight:"100vh"
};

const profileCard = {
  background:"white",
  padding:"30px",
  borderRadius:"14px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.08)"
};

const profileGrid = {
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
  gap:"20px"
};

const headerRow = {
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
  marginTop:"40px"
};

const appointmentCard = {
  background:"white",
  padding:"20px",
  borderRadius:"12px",
  marginTop:"20px",
  boxShadow:"0 8px 20px rgba(0,0,0,0.08)"
};

const appointmentGrid = {
  display:"grid",
  gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",
  gap:"15px",
  alignItems:"center"
};

const logoutBtn = {
  background:"#ef4444",
  color:"white",
  border:"none",
  padding:"10px 18px",
  borderRadius:"8px",
  cursor:"pointer"
};

const excelBtn = {
  background:"#16a34a",
  color:"white",
  border:"none",
  padding:"10px 16px",
  borderRadius:"8px",
  cursor:"pointer",
  display:"flex",
  alignItems:"center",
  gap:"6px"
};

const actionBtn = {
  background:"#0E7490",
  color:"white",
  border:"none",
  padding:"8px 15px",
  borderRadius:"8px",
  cursor:"pointer"
};

const cancelBtn = {
  background:"#ef4444",
  color:"white",
  border:"none",
  padding:"8px 15px",
  borderRadius:"8px",
  cursor:"pointer"
};

export default Profile;
