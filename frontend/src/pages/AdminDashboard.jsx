import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/feedback");
      setFeedbacks(res.data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  const deleteFeedback = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/feedback/${id}`);
      fetchFeedbacks();
    } catch (error) {
      console.error("Error deleting feedback:", error);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  // Calculate average rating
  const avgRating =
    feedbacks.length > 0
      ? (feedbacks.reduce((a, b) => a + b.rating, 0) / feedbacks.length).toFixed(1)
      : 0;

  return (
    <div style={pageContainer}>
      <div style={dashboardBox}>
        <h1 style={heading}>Admin Dashboard</h1>
        <p style={subtitle}>
          Total Feedbacks: <b>{feedbacks.length}</b> | 🌟 Average Rating:{" "}
          <b>{avgRating}</b> / 5
        </p>

        {feedbacks.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>No feedback available yet.</p>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Subject</th>
                <th>Rating</th>
                <th>Comment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb) => (
                <tr key={fb._id}>
                  <td>{fb.name}</td>
                  <td>{fb.subject}</td>
                  <td>{fb.rating}</td>
                  <td>{fb.comment}</td>
                  <td>
                    <button
                      onClick={() => deleteFeedback(fb._id)}
                      style={deleteBtn}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

// 💅 Styles
const pageContainer = {
  minHeight: "100vh",
  width: "100vw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #007BFF 0%, #6c63ff 100%)",
  padding: "40px 0",
};

const dashboardBox = {
  width: "95%",
  maxWidth: "1000px",
  backgroundColor: "#fff",
  borderRadius: "12px",
  padding: "30px",
  boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
};

const heading = {
  textAlign: "center",
  color: "#222",
  fontSize: "26px",
  fontWeight: "700",
};

const subtitle = {
  textAlign: "center",
  marginBottom: "20px",
  color: "#007BFF",
  fontSize: "16px",
  fontWeight: "500",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  textAlign: "left",
};

const deleteBtn = {
  backgroundColor: "#dc3545",
  color: "white",
  border: "none",
  borderRadius: "6px",
  padding: "6px 12px",
  cursor: "pointer",
};

export default AdminDashboard;
