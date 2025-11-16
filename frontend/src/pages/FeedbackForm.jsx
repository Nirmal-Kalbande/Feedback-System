import { useState } from "react";
import axios from "axios";

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    rating: 0,
    comment: "",
  });
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle star rating click
  const handleRating = (value) => {
    setFormData({ ...formData, rating: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      setMessage("⭐ Please give a rating before submitting.");
      return;
    }
    try {
      const res = await axios.post("http://localhost:5000/api/feedback", formData);
      setMessage(res.data.message);
      setShowPopup(true);

      // Reset form after short delay
      setTimeout(() => {
        setShowPopup(false);
        setFormData({ name: "", subject: "", rating: 0, comment: "" });
        setMessage("");
      }, 2500);
    } catch (err) {
      setMessage("❌ Error submitting feedback. Please try again.");
    }
  };

  return (
    <div style={pageContainer}>
      <div style={formCard}>
        <h1 style={heading}>Student Feedback Form</h1>

        <form onSubmit={handleSubmit} style={formStyle}>
          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          {/* Subject Dropdown */}
          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Subject</option>
            <option value="Advanced Web Programming">Advanced Web Programming</option>
            <option value="Intelligent Systems">Intelligent Systems</option>
            <option value="Cloud Computing">Cloud Computing</option>
            <option value="Computer Network">Computer Network</option>
            <option value="Theory of Computation">Theory of Computation</option>
          </select>

          {/* Subject Selection Text */}
          {formData.subject && (
            <p style={{ textAlign: "center", color: "#007BFF", marginTop: "-5px" }}>
              You are giving feedback for: <b>{formData.subject}</b>
            </p>
          )}

          {/* Star Rating */}
          <div style={starContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                style={{
                  fontSize: "28px",
                  color: star <= formData.rating ? "#FFD700" : "#ccc",
                  cursor: "pointer",
                  transition: "0.2s",
                }}
                onClick={() => handleRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          {/* Comment */}
          <textarea
            name="comment"
            placeholder="Your Comments"
            rows="4"
            value={formData.comment}
            onChange={handleChange}
            required
            style={{ ...inputStyle, resize: "none" }}
          ></textarea>

          {/* Submit Button */}
          <button type="submit" style={buttonStyle}>
            Submit Feedback
          </button>
        </form>

        {/* Message */}
        {message && (
          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
              color: message.includes("Error") ? "#dc3545" : "#28a745",
              fontWeight: "600",
            }}
          >
            {message}
          </p>
        )}
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div style={popupOverlay}>
          <div style={popupBox}>
            <h3 style={{ color: "#28a745" }}>✅ Thank you!</h3>
            <p>Your feedback was submitted successfully.</p>
          </div>
        </div>
      )}
    </div>
  );
};

// 🎨 Styles
const pageContainer = {
  minHeight: "100vh",
  width: "100vw",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #007BFF 0%, #6c63ff 100%)",
  position: "relative",
  overflow: "hidden",
};

const formCard = {
  background: "#fff",
  width: "90%",
  maxWidth: "500px",
  padding: "40px",
  borderRadius: "12px",
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
};

const heading = {
  textAlign: "center",
  fontSize: "24px",
  marginBottom: "20px",
  color: "#333",
  fontWeight: "700",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const inputStyle = {
  padding: "12px 14px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  fontSize: "15px",
  color: "#333",
  backgroundColor: "#f9f9f9",
  outline: "none",
};

const buttonStyle = {
  backgroundColor: "#007BFF",
  color: "white",
  border: "none",
  borderRadius: "8px",
  padding: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "0.3s",
};

const starContainer = {
  textAlign: "center",
  margin: "10px 0",
};

const popupOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const popupBox = {
  backgroundColor: "#fff",
  padding: "30px 50px",
  borderRadius: "12px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  animation: "fadeIn 0.3s ease",
};

export default FeedbackForm;
