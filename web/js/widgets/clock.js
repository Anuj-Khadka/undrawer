export const meta = {
  name: "clock",
  sizes: ["1x1", "2x1", "2x2", "4x2", "8x4"],
  minSize: "1x1",
  subscribes: [],           // self-contained: reads the browser's own clock
};

export function mount(tile, ctx) {
  tile.classList.add("clock");
  tile.innerHTML = `
    <div class="clock__date"></div>
    <div class="clock__meridiem"></div>
    <div class="clock__time"></div>
  `;

  const dateEl = tile.querySelector(".clock__date");
  const meridiemEl = tile.querySelector(".clock__meridiem");
  const timeEl = tile.querySelector(".clock__time");

  function render() {
    const now = new Date();

    let hours = now.getHours();
    const meridiem = hours < 12 ? "AM" : "PM";
    hours = hours % 12 || 12;                       // 0 -> 12, 13 -> 1
    const minutes = String(now.getMinutes()).padStart(2, "0");

    timeEl.textContent = `${hours}:${minutes}`;     // e.g. "5:11"
    meridiemEl.textContent = meridiem;
    dateEl.textContent = now.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });                                             // e.g. "Saturday, December 19"
  }

  render();                                   // paint immediately, don't wait 1s
  const timer = setInterval(render, 1000);    // tick every second

  return {
    update() {},                              // no server data to receive
    destroy() {
      clearInterval(timer);                   // the contract's cleanup promise
      tile.classList.remove("clock");
      tile.innerHTML = "";
    },
  };
}
