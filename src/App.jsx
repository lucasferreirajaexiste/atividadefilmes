import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchPage from "./pages/SearchPage";
import DetailsPage from "./pages/DetailsPage";
import FavoritesPage from "./pages/FavoritesPage";
import ApiKeyPage from "./pages/ApiKeyPage";
import styles from "./App.module.css";

function App() {
	return (
		<div className={styles.container}>
			<Navbar />
			<Routes>
				<Route path="/" element={<SearchPage />} />
				<Route path="/details/:id" element={<DetailsPage />} />
				<Route path="/favorites" element={<FavoritesPage />} />
				<Route path="/apikey" element={<ApiKeyPage />} />
			</Routes>
		</div>
	);
}

export default App;
