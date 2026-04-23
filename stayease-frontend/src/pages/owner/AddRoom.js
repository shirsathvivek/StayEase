import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddRoom.css";

function AddRoom() {
  const { pgId } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState({
    roomNo: "",
    sharing: "",
    rentPerBed: "",
    totalBeds: "",
    availableBeds: ""
  });

  const handleChange = (e) => {
    setRoom({ ...room, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `http://localhost:8080/api/rooms/pg/${pgId}`,
        room
      );
      navigate(-1); // back to PG list
    } catch (err) {
      console.log(err);
      alert("Failed to add room");
    }
  };

  return (
    <div className="add-room-container">

      {/* Header */}
      <div className="add-room-header">
        <div className="add-room-title">
          <span className="plus-icon">＋</span>
          <span>Add Room</span>
        </div>

        <button className="back-btn" onClick={() => navigate(-1)}>
          ⬅ Back
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="add-room-form">

        <input
          name="roomNo"
          value={room.roomNo}
          onChange={handleChange}
          placeholder="Room No"
          required
        />

        <input
          name="sharing"
          value={room.sharing}
          onChange={handleChange}
          placeholder="Sharing (1/2/3)"
          required
        />

        <input
          type="number"
          name="rentPerBed"
          value={room.rentPerBed}
          onChange={handleChange}
          placeholder="Rent per bed"
          required
        />

        <input
          type="number"
          name="totalBeds"
          value={room.totalBeds}
          onChange={handleChange}
          placeholder="Total beds"
          required
        />

        <input
          type="number"
          name="availableBeds"
          value={room.availableBeds}
          onChange={handleChange}
          placeholder="Available beds"
          required
        />

        <button type="submit" className="add-btn">
          Add
        </button>

      </form>
    </div>
  );
}

export default AddRoom;