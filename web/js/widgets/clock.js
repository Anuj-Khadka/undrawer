export const meta = {
  name: "clock",
  sizes: ["1x1", "2x1", "2x2", "4x2", "8x4"],
  minSize: "1x1",
  subscribes: [],           // self-contained: reads the browser's own clock
};

export function mount(tile, ctx) {
  function render() {
    tile.textContent = new Date().toLocaleTimeString();
  }
  render();                                 // paint immediately, don't wait 1s
  const timer = setInterval(render, 1000);  // tick every second

  return {
    update() {},                            // no server data to receive
    destroy() { clearInterval(timer); },    // the contract's cleanup promise
  };
}