export function saveApiKey(key) {
	localStorage.setItem("omdbApiKey", key);
}

export function getApiKey() {
	return localStorage.getItem("omdbApiKey");
}
