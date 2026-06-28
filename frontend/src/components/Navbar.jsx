import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">

      <div className="container nav-container">

        <Link to="/" className="logo">
          🔮 AstroGuide
        </Link>

        <nav>
          <ul className="nav-links">

            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            <li>
              <NavLink to="/about">About</NavLink>
            </li>

            <li>
              <NavLink to="/services">Services</NavLink>
            </li>

            <li>
              <NavLink to="/horoscope">Horoscope</NavLink>
            </li>

            <li>
              <NavLink to="/tarot">Tarot</NavLink>
            </li>

            <li>
              <NavLink to="/appointment">Appointment</NavLink>
            </li>

            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>

          </ul>
        </nav>

      </div>

    </header>
  );
}

export default Navbar;