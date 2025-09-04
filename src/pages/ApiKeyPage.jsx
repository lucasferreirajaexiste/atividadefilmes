import { useState, useEffect } from "react";
import { saveApiKey, getApiKey } from "../utils/localStorage";
import styles from "./ApiKeyPage.module.css";

function ApiKeyPage() {
	const [apiKey, setApiKey] = useState("");

	useEffect(() => {
		const saved = getApiKey();
		if (saved) setApiKey(saved);
	}, []);

	const handleSave = () => {
		saveApiKey(apiKey);
		alert("API Key salva!");
	};

	return (
		<div>
			<h2>Configurar API Key</h2>
			<input
				className={styles.input}
				type="text"
				value={apiKey}
				onChange={(e) => setApiKey(e.target.value)}
				placeholder="Digite sua OMDb API Key"
			/>
			<button onClick={handleSave}>Salvar</button>
		</div>
	);
}

export default ApiKeyPage;
