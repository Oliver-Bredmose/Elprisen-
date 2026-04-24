import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.scss";
import icon from "../images/icon.svg"

export function Navbar() {
  const location = useLocation();

  return (
     <nav className={styles.navbar}>
      <img src={icon} alt="icon.svg" />
      <ul>
        <li>
          <Link to="/oversigt" className={location.pathname === "/oversigt" ? styles.active : ""}>Oversigt</Link>
        </li>
        <li>
          <Link to="/" className={location.pathname === "/" ? styles.active : ""}>Lige Nu</Link>
        </li>
        <li>
          <Link to="/historik" className={location.pathname === "/historik" ? styles.active : ""}>Historik</Link>
        </li>
      </ul>
    </nav>
  )
}