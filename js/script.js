function showPage(name) {
	document.querySelectorAll(".page").forEach(function (p) {
		p.hidden = true;
	});
	document.getElementById("p-" + name).hidden = false;
}

function authClick() {
	showPage("login");
}