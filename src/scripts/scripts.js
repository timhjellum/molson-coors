/* ==========================================================================
   SELECTED SCREENS — wireframe gallery + lightbox
   Each card's data-frame is a standalone wireframe page, opened in an iframe.
   ========================================================================== */
(function () {
	"use strict";

	var items = Array.prototype.slice.call(document.querySelectorAll("#mcGalGrid .mc-gal-item"));
	if (!items.length) { return; }

	var lightbox = document.getElementById("mcLightbox");
	var frameEl = document.getElementById("mcLightboxFrame");
	var titleEl = document.getElementById("mcLightboxTitle");
	var descEl = document.getElementById("mcLightboxDesc");
	var counterEl = document.getElementById("mcLightboxCounter");
	var closeBtn = document.getElementById("mcLightboxClose");
	var prevBtn = document.getElementById("mcLightboxPrev");
	var nextBtn = document.getElementById("mcLightboxNext");
	var current = 0;
	var lastFocused = null;

	function render() {
		var el = items[current];
		var title = el.querySelector(".mc-gal-cap-title").textContent;
		var frame = el.dataset.frame;
		if (frameEl.getAttribute("src") !== frame) { frameEl.setAttribute("src", frame); }
		frameEl.title = title;
		titleEl.textContent = title;
		descEl.textContent = el.querySelector(".mc-gal-cap-desc").textContent;
		counterEl.textContent = (current + 1) + " / " + items.length;
		prevBtn.disabled = current === 0;
		nextBtn.disabled = current === items.length - 1;
	}

	function open(index) {
		current = index;
		lastFocused = document.activeElement;
		render();
		lightbox.classList.add("is-open");
		lightbox.setAttribute("aria-hidden", "false");
		document.body.style.overflow = "hidden";
		closeBtn.focus();
	}

	function close() {
		lightbox.classList.remove("is-open");
		lightbox.setAttribute("aria-hidden", "true");
		document.body.style.overflow = "";
		if (lastFocused) { lastFocused.focus(); }
	}

	function go(delta) {
		var next = current + delta;
		if (next < 0 || next >= items.length) { return; }
		current = next;
		render();
	}

	function onKey(key) {
		if (!lightbox.classList.contains("is-open")) { return; }
		if (key === "Escape") { close(); }
		else if (key === "ArrowRight") { go(1); }
		else if (key === "ArrowLeft") { go(-1); }
	}

	items.forEach(function (el, i) {
		el.addEventListener("click", function () { open(i); });
	});
	closeBtn.addEventListener("click", close);
	prevBtn.addEventListener("click", function () { go(-1); });
	nextBtn.addEventListener("click", function () { go(1); });
	lightbox.addEventListener("click", function (e) { if (e.target === lightbox) { close(); } });
	document.addEventListener("keydown", function (e) { onKey(e.key); });

	// keys pressed while a wireframe has focus are forwarded from inside its frame
	window.addEventListener("message", function (e) {
		if (e.origin !== location.origin || !e.data || !e.data.galKey) { return; }
		onKey(e.data.galKey);
	});
})();
