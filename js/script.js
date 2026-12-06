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

function buy(btn) {
	if (needLogin()) return;
	var box = btn.closest("tr, .card");
	var name = box.querySelector("h3, td").textContent;
	var price = box.querySelector(".card-price, td:nth-child(2)").textContent;
	var qty = box.querySelector("td:nth-child(3)");
	add("d-buys", '<div class="list-item"><b>' + name + '</b><span class="right">' + price + (qty ? " x " + qty.textContent : "") + "</span></div>");
	add("d-notes", "<p>You bought " + name + ".</p>");
	btn.textContent = "Bought"; btn.disabled = true;
	alert("Bought! See it in My Dashboard > My Purchases.");
	if (box.classList.contains("card")) rate(box.querySelector(".mut").textContent.replace("Seller: ", "").split(" | ")[0]);
}

function sellNow(b) {
	var c = b.closest("tr").children;
	var item = c[0].textContent, price = c[1].textContent, qty = c[2].textContent;
	document.querySelectorAll(".styled-table tbody tr").forEach(function (r) {
		if (r.children[0].textContent === item) r.remove();
	});
	add("d-notes", '<div class="list-item">You sold <b>' + item + '</b> x ' + qty + ' at ' + price + '</div>');
}

function rate(seller) {
	var r = prompt("Rate " + seller + " (type 1 to 5):");
	if (/^[1-5]$/.test(r)) add("d-notes", "<p>You rated " + seller + " " + r + "/5.</p>");
}

function bid(btn) {
	if (needLogin()) return;
	var box = btn.closest(".card");
	var price = Number(box.querySelector(".card-price").textContent.replace("₱", "")) + 50;
	box.querySelector(".card-price").textContent = "₱" + price;
	add("d-notes", "<p>You bid ₱" + price + " on " + box.querySelector("h3").textContent + ".</p>");
}

function msg(btn) {
	if (needLogin()) return;
	var box = btn.closest(".card");
	var name = box.querySelector("h3").textContent;
	var seller = box.querySelector(".mut").textContent.replace("Seller: ", "").split(" | ")[0];
	var text = prompt("Message to " + seller + " about " + name + ":");
	if (!text) return;
	add("d-sent", '<div class="list-item"><b>To ' + seller + " about " + name + '</b><br><span class="mut">' + text + "</span></div>");
	alert("Message sent to " + seller + "!");
}

function cancel(btn) {
	if (needLogin()) return;
	var name = btn.closest(".card, tr").querySelector("h3, td").textContent;
	document.querySelectorAll(".card, .own, #d-list .list-item, #d-orders .list-item").forEach(function (x) {
		if (x.querySelector("h3, td, b").textContent !== name) return;
		if (x.classList.contains("list-item")) x.innerHTML += ' <span class="off">Cancelled</span>'; else x.remove();
	});
	add("d-notes", "<p>You cancelled " + name + ".</p>");
}

function postOrder() {
	if (needLogin()) return false;
	document.querySelectorAll(".new-row").forEach(function (r) { r.hidden = false; });
	$("new-order").hidden = false;
	return false;
}

function sell() {
	if (needLogin()) return false;
	var k = $("sell-form").ty.value === "Auction" ? "auc" : "fix";
	$("new-" + k).querySelector("img").src = URL.createObjectURL($("sell-form").img.files[0]);
	if (k === "auc") $("new-timer").dataset.end = Date.now() + 300000;
	$("new-" + k).hidden = $("list-" + k).hidden = false;
	alert("Published! It is now on the Home page and in My Dashboard > My Listings.");
	return false;
}

function search() {
	var q = $("f-q").value.toLowerCase();
	var type = $("f-type").value;
	document.querySelectorAll("[data-type]").forEach(function (x) {
		x.hidden = type !== "all" && x.dataset.type !== type;
	});
	document.querySelectorAll("#p-home .card, #p-home tbody tr").forEach(function (c) {
		c.style.display = c.querySelector("h3, td").textContent.toLowerCase().indexOf(q) < 0 ? "none" : "";
	});
	return false;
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