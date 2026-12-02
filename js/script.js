var user = "";
function $(id) { return document.getElementById(id); }

function needLogin() {
	if (user === "") { alert("Please log in first."); showPage("login"); }
	return user === "";
}

function showPage(name) {
	if (name === "dash" && needLogin()) return;
	document.querySelectorAll(".page").forEach(function (p) { p.hidden = true; });
	document.querySelectorAll("#nav a").forEach(function (a) { a.classList.toggle("on", a.id === "nav-" + name); });
	$("p-" + name).hidden = false;
	window.scrollTo(0, 0);
}

function add(id, html) {
	var empty = $(id).querySelector(".none");
	if (empty) empty.remove();
	$(id).innerHTML += html;
}

function enter(name) {
	user = name;
	$("d-name").textContent = "Welcome, " + name;
	$("nav-login").textContent = "Logout (" + name + ")";
	showPage("dash");
	return false;
}

function authClick() {
	if (user === "") return showPage("login");
	user = ""; $("nav-login").textContent = "Login / Register";
	showPage("home");
}

function tick() {
	var now = Date.now();
	document.querySelectorAll(".timer").forEach(function (t) {
		if (!t.dataset.end) t.dataset.end = now + Number(t.dataset.sec) * 1000;
		var s = Math.ceil((t.dataset.end - now) / 1000);
		if (s <= 0) {
			t.textContent = "Auction ended";
			t.className = "timer ended";
			var b = t.closest(".card").querySelector(".btn.o");
			if (b) b.disabled = true;
			return;
		}
		t.textContent = "Ends in " + Math.floor(s / 60) + "m " + s % 60 + "s";
		t.classList.toggle("urgent", s < 30);
	});
}

tick(); setInterval(tick, 1000);