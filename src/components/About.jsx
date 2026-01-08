import { Link, useLocation } from "react-router-dom";
import "./styles.css";

export default function About() {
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
            state={{ name: "Naseera", year: 2026 }}
          >
            Home
          </Link>
          <Link className="navlink" to="/">
            About
          </Link>
        </nav>
      </header>

      <main className="center">
        <h1 className="title">About Me</h1>

        <section className="card">
          <p className="cardText">
            I belong to  <span className="mono">{location.state?.course ?? "—"}</span>
          </p>
        </section>
      </main>
    </div>
  );
}
