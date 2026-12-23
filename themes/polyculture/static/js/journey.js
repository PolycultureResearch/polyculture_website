// Draws the dotted path that winds from photo to photo on the journey page.
// Without this script the page still reads fine: the stops just alternate sides.
(function () {
  var journey = document.querySelector('[data-journey]');
  if (!journey || !window.SVGElement) return;

  var NS = 'http://www.w3.org/2000/svg';
  var svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'journey__path');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML =
    '<defs><linearGradient id="journey-gradient" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1">' +
    '<stop offset="0" stop-color="#FF2E7E"/><stop offset="1" stop-color="#2D9CDB"/>' +
    '</linearGradient></defs><path fill="none" stroke="url(#journey-gradient)"/>';
  journey.insertBefore(svg, journey.firstChild);

  var path = svg.querySelector('path');
  var gradient = svg.querySelector('linearGradient');

  function draw() {
    var box = journey.getBoundingClientRect();
    var width = box.width;
    var height = box.height;
    if (!width || !height) return;

    // Start at the top centre, pass through the middle of each photo, and
    // finish at the bottom centre, pointing at the call to action.
    var points = [{ x: width / 2, y: 0 }];
    journey.querySelectorAll('.journey-stop__media img').forEach(function (img) {
      var r = img.getBoundingClientRect();
      points.push({ x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 });
    });
    points.push({ x: width / 2, y: height });

    var d = 'M' + points[0].x + ' ' + points[0].y;
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1];
      var b = points[i];
      var mid = (a.y + b.y) / 2;
      d += ' C' + a.x + ' ' + mid + ' ' + b.x + ' ' + mid + ' ' + b.x + ' ' + b.y;
    }

    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    gradient.setAttribute('y2', height);
    path.setAttribute('d', d);
  }

  draw();
  window.addEventListener('load', draw);
  if (window.ResizeObserver) {
    new ResizeObserver(draw).observe(journey);
  } else {
    window.addEventListener('resize', draw);
  }
})();
