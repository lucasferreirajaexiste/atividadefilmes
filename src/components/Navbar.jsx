import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
	return (
		<nav className={styles.navbar}>
			<Link to="/">Busca</Link>
			<Link to="/favorites">Favoritos</Link>
			<Link to="/apikey">API Key</Link>
		</nav>
	);
}

export default Navbar;
