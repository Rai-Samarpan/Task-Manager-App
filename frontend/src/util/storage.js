export function getAuth() {
	try {
		const raw = localStorage.getItem('auth');
		return raw ? JSON.parse(raw) : null;
	} catch (err) {
		return null;
	}
}

export function setAuth(payload) {
	try {
		localStorage.setItem('auth', JSON.stringify(payload));
	} catch (err) {}
}

export function clearAuth() {
	try {
		localStorage.removeItem('auth');
	} catch (err) {}
}

export default { getAuth, setAuth, clearAuth };
