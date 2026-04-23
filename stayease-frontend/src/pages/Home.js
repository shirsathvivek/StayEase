import "./Home.css";
import { useNavigate } from "react-router-dom";   // ✅ correct import

function Home() {

  const navigate = useNavigate();   // ✅ THIS LINE WAS MISSING

  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>Welcome to StayEase</h1>
        <p>Simple & smart way to manage local PGs</p>

        <button
          className="explore-btn"
          onClick={() => navigate("/find-pg")}   // ✅ now works
        >
          Explore PGs
        </button>
      </section>

      {/* INFO SECTION */}
      <section className="info">

        <div className="card">
          <h2>Our Mission</h2>
          <p>
            To make PG management simple, organized, and stress-free
            for both owners and students.
          </p>
        </div>

        <div className="card">
          <h2>Our Vision</h2>
          <p>
            To connect local PGs digitally and create a trusted,
            easy-to-use accommodation platform.
          </p>
        </div>

        <div className="card">
          <h2>Why StayEase?</h2>
          <p>
            Easy room tracking, student records, and smooth communication
            in one simple system.
          </p>
        </div>

      </section>
    </div>
  );
}

export default Home;