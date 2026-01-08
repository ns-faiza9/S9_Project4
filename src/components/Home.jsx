import { Link, useLocation } from "react-router-dom";
import "./styles.css";

export default function Home() {
  const location = useLocation();

  return (
    <div className="page gradient-bg">
      <header className="topbar">
        <nav className="nav">
          <Link className="navlink" to="/">
            Main
          </Link>
          <Link className="navlink" to="/">
            Home
          </Link>
          <Link className="navlink" to="/about" state={{ course: "CSE" }}>
            About
          </Link>
        </nav>
      </header>

      <main className="center">
        <h1 className="title">Home</h1>

        <section className="card">
          <h3 className="cardTitle">Received from Master</h3>
          <p className="cardText">
            {location.state?.name ? (
              <>
                Hello <span className="mono">{location.state.name}</span> —{" "}
                <span className="mono">{location.state.year}</span>
              </>
            ) : (
              "No state received. Open Home from the Master page navbar."
            )}
          </p>
        </section>
      </main>
    </div>
  );
}
