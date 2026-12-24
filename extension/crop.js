const c = document.querySelector("canvas"),
  ctx = c.getContext("2d"),
  btn = document.querySelector("button"),
  img = new Image();
let start, rect;
function point(e) {
  const b = c.getBoundingClientRect();
  return [
    Math.max(0, Math.min(c.width, ((e.clientX - b.x) * c.width) / b.width)),
    Math.max(0, Math.min(c.height, ((e.clientY - b.y) * c.height) / b.height)),
  ];
}
chrome.tabs
  .captureVisibleTab({ format: "png" })
  .then((data) => {
    img.onload = () => {
      c.width = img.width;
      c.height = img.height;
      ctx.drawImage(img, 0, 0);
      ctx.strokeStyle = "#ed2476";
      ctx.lineWidth = 5;
      c.onpointerdown = (e) => {
        c.setPointerCapture(e.pointerId);
        start = point(e);
        btn.disabled = true;
      };
      c.onpointermove = (e) => {
        if (!start) return;
        let [x, y] = point(e),
          [a, b] = start;
        rect = [
          Math.min(x, a),
          Math.min(y, b),
          Math.abs(a - x),
          Math.abs(b - y),
        ];
        ctx.drawImage(img, 0, 0);
        ctx.strokeRect(...rect);
        btn.disabled = rect[2] < 12 || rect[3] < 12;
      };
      c.onpointerup = c.onpointercancel = () => (start = null);
    };
    img.src = data;
  })
  .catch(
    () =>
      (document.querySelector("#help").textContent =
        "Open a shopping page and click the extension again."),
  );
btn.onclick = () => {
  let output = document.createElement("canvas");
  output.width = rect[2];
  output.height = rect[3];
  output
    .getContext("2d")
    .drawImage(img, ...rect, 0, 0, output.width, output.height);
  let a = document.createElement("a");
  a.download = "hem-garment.png";
  a.href = output.toDataURL();
  a.click();
};
