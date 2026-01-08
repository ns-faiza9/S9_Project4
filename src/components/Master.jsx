import { Link, useLocation } from "react-router-dom";
import "./styles.css";

export default function Master() {
  const location = useLocation();

  return (
    <div className="page gradient-bg">
      <header className="topbar">
        <nav className="nav">
          <Link className="navlink" to="/">
            Main
          </Link>

          <Link
            className="navlink"
            to="/home"
            state={{ name: "React Student", year: 2026 }}
          >
            Home
          </Link>

          <Link className="navlink" to="/about" state={{ course: "CSE" }}>
            About
          </Link>
        </nav>
      </header>

      <main className="center">
        <h1 className="title">Hi! I am Naseera.</h1>
        <h2 className="subtitle">Welcome to my portfolio!</h2>

        <section className="card">
          <h3 className="cardTitle">Student Details</h3>
          <p className="cardText">
            name: <span className="mono">{location.state?.name ?? "Naseera"}</span>
          </p>
          <p className="cardText">
            year: <span className="mono">{location.state?.year ?? "1st year"}</span>
          </p>
          <p className="cardText">
            course: <span className="mono">{location.state?.course ?? "CSE"}</span>
          </p>
        </section>
      </main>
    </div>
  );
}
