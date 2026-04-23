import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import RoomForm from "./Room";   // ✅ ONLY ROOM FORM
import "./AddPG.css";

function AddPG() {
  const navigate = useNavigate();

  const [pg, setPg] = useState({
    name: "",
    address: "",
    city: "",
    deposit: "",
    pgType: "",
    food: "",
    amenities: "",
    rules: "",
    contact: "",
    rooms: []
  });

  const handleChange = (e) => {
    setPg({ ...pg, [e.target.name]: e.target.value });
  };

  const handleAddRoom = (room) => {
    setPg({ ...pg, rooms: [...pg.rooms, room] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (pg.rooms.length === 0) {
      alert("Please add at least one room ❌");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/pgs/add", pg);
      alert("PG Added Successfully ✅");
      navigate("/owner");
    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }
  };

  return (
    <div className="addpg-main">
      <div className="addpg-card">
        <h2>Add New PG</h2>
        <p>Fill all PG details carefully</p>

        <form onSubmit={handleSubmit} className="addpg-form">

          <div className="form-group">
            <label>PG Name</label>
            <input type="text" name="name" required onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Full Address</label>
            <textarea name="address" required onChange={handleChange}></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>City</label>
              <input type="text" name="city" required onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>PG Type</label>
              <select name="pgType" required onChange={handleChange}>
                <option value="">Select</option>
                <option>Boys</option>
                <option>Girls</option>
                <option>Both</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Deposit (₹)</label>
              <input type="number" name="deposit" required onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Food Facility</label>
              <select name="food" required onChange={handleChange}>
                <option value="">Select</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Contact</label>
            <input type="text" name="contact" required onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Amenities</label>
            <textarea name="amenities" onChange={handleChange}></textarea>
          </div>

          <div className="form-group">
            <label>Rules</label>
            <textarea name="rules" onChange={handleChange}></textarea>
          </div>

          {/* ✅ ADD ROOM FORM */}
          <RoomForm onAddRoom={handleAddRoom} />

          {/* ✅ SHOW ADDED ROOMS */}
          {pg.rooms.length > 0 && (
            <div className="room-list">
              <h3>Added Rooms</h3>
              {pg.rooms.map((r, i) => (
                <div key={i} className="room-item">
                  🏠 Room {r.roomNo} | {r.sharing}-sharing | ₹{r.rentPerBed}/bed | 
                  Beds: {r.availableBeds}/{r.totalBeds}
                </div>
              ))}
            </div>
          )}

          <button className="addpg-btn">Add PG</button>

        </form>
      </div>
    </div>
  );
}

export default AddPG;