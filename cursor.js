/* Jaqui Running Club — cursor tenis animado que camina con el mouse.
   Reutiliza el SVG del cursor tenis rosa actual (#E4007C).
   Sin JS (o en pantallas táctiles) queda el cursor tenis estático
   definido en style.css como fallback. */
(function () {
  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

  var SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32" aria-hidden="true">'
    + "<path d='M1 11 H6' stroke='#E4007C' stroke-width='2' stroke-linecap='round'/>"
    + "<path d='M0 16 H5' stroke='#FF4DA6' stroke-width='2' stroke-linecap='round'/>"
    + "<path d='M1 21 H6' stroke='#E4007C' stroke-width='2' stroke-linecap='round'/>"
    + "<path d='M10 18 C12 12 16 9 21 10 L26 12 C29 13 30 15 30 17 C30 19 28 20 25 20 L12 21 C10 21 9 20 10 18 Z' fill='#E4007C'/>"
    + "<path d='M9 20 L30 20 L29 24 L11 24 C9 24 8 22 9 20 Z' fill='#ffffff' stroke='#111111' stroke-width='1'/>"
    + "<path d='M17 11 L20 14 M20 10 L23 13' stroke='#ffffff' stroke-width='1.4' stroke-linecap='round'/>"
    + "</svg>";

  var shoe = document.createElement("div");
  shoe.id = "shoe-cursor";
  shoe.setAttribute("aria-hidden", "true");
  shoe.innerHTML = '<div class="shoe-walk">' + SVG + "</div>";
  document.body.appendChild(shoe);
  var walk = shoe.firstChild;

  document.documentElement.classList.add("animated-cursor");

  var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
  var x = tx, y = ty, phase = 0, shown = false;
  var tilt = 0, lift = 0;

  document.addEventListener("mousemove", function (e) {
    tx = e.clientX; ty = e.clientY;
    if (!shown) { shown = true; shoe.classList.add("on"); }
  }, { passive: true });
  document.addEventListener("mouseleave", function () {
    shown = false; shoe.classList.remove("on");
  });
  document.addEventListener("mouseenter", function () {
    shown = true; shoe.classList.add("on");
  });

  /* Sobre iframes (p. ej. el formulario de Tally) el mouse no llega al
     documento: ocultar el tenis mientras se está sobre el iframe. */
  var frames = document.querySelectorAll("iframe");
  for (var i = 0; i < frames.length; i++) {
    frames[i].addEventListener("mouseover", function () { shoe.classList.remove("on"); });
    frames[i].addEventListener("mouseout", function () { if (shown) shoe.classList.add("on"); });
  }

  function frame() {
    var dx = tx - x, dy = ty - y;
    x += dx * 0.35; y += dy * 0.35;
    var dist = Math.sqrt(dx * dx + dy * dy);
    phase += dist * 0.045;
    var moving = dist > 0.4;
    var targetTilt = moving ? Math.sin(phase) * 9 : 0;
    var targetLift = moving ? -Math.abs(Math.cos(phase)) * 5 : 0;
    tilt += (targetTilt - tilt) * 0.2;
    lift += (targetLift - lift) * 0.2;
    shoe.style.transform = "translate3d(" + (x - 6) + "px," + (y - 14) + "px,0)";
    walk.style.transform = "translateY(" + lift.toFixed(2) + "px) rotate(" + tilt.toFixed(2) + "deg)";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
