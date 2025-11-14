// Simple persistent counter
const STORAGE_KEY = 'counterValue';

function getStoredValue() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw === null ? 0 : Number(raw) || 0;
	} catch (e) {
		// localStorage may be unavailable in some environments
		return 0;
	}
}

function setStoredValue(v) {
	try {
		localStorage.setItem(STORAGE_KEY, String(v));
	} catch (e) {
		// ignore
	}
}

const counter = {
	value: getStoredValue(),
	set(v) {
		this.value = Number(v) || 0;
		setStoredValue(this.value);
		updateDisplay();
	},
	increment() { this.set(this.value + 1); },
	decrement() { this.set(this.value - 1); },
	reset() { this.set(0); }
};

function updateDisplay() {
	const el = typeof document !== 'undefined' && document.getElementById('counter');
	if (el) el.textContent = String(counter.value);
}

function init() {
	updateDisplay();
	if (typeof document === 'undefined') return;
	const inc = document.getElementById('increment');
	const dec = document.getElementById('decrement');
	const res = document.getElementById('reset');
	if (inc) inc.addEventListener('click', () => counter.increment());
	if (dec) dec.addEventListener('click', () => counter.decrement());
	if (res) res.addEventListener('click', () => counter.reset());
}

// Auto-init in browser
if (typeof window !== 'undefined') {
	window.addEventListener('DOMContentLoaded', init);
	// expose to dev console
	window.counter = counter;
}

// CommonJS export for tests or Node imports
if (typeof module !== 'undefined' && module.exports) {
	module.exports = { counter, getStoredValue, setStoredValue, init, updateDisplay };
}

