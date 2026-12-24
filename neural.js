// ============================================================
//  NEURAL NET APP: a small neural network that learns live.
//  No library is used. The network has 2 inputs (x and y),
//  two hidden layers of 16 neurons, and 1 output (blue or orange).
// ============================================================

class Network {
  constructor(sizes) {
    this.sizes = sizes;
    this.steps = 0;
    // One weight table and one bias list between each pair of layers
    this.layers = sizes.slice(1).map((out, i) => {
      const inn = sizes[i], spread = Math.sqrt(2 / (inn + out));
      const table = (fill) => Float64Array.from({ length: (inn + 1) * out }, fill);
      return {
        inn, out,
        // Each neuron has "inn" weights, then 1 bias at the end of its row
        w: table((_, k) => (k % (inn + 1) === inn ? 0 : spread * randomNormal())),
        grad: table(() => 0), m: table(() => 0), v: table(() => 0),
      };
    });
  }

  // FORWARD: turn an input into an answer between 0 (orange) and 1 (blue)
  forward(x, y) {
    let values = [x, y];
    this.memory = [values];
    this.layers.forEach((layer, index) => {
      const last = index === this.layers.length - 1;
      const next = new Array(layer.out);
      for (let o = 0; o < layer.out; o++) {
        const row = o * (layer.inn + 1);
        let sum = layer.w[row + layer.inn];
        for (let i = 0; i < layer.inn; i++) sum += layer.w[row + i] * values[i];
        next[o] = last ? 1 / (1 + Math.exp(-sum)) : Math.tanh(sum);
      }
      values = next;
      this.memory.push(values);
    });
    return values[0];
  }

  // BACKWARD: find how much each weight caused the mistake
  backward(mistake) {
    let errors = [mistake];
    for (let index = this.layers.length - 1; index >= 0; index--) {
      const layer = this.layers[index], before = this.memory[index];
      const earlier = new Array(layer.inn).fill(0);
      for (let o = 0; o < layer.out; o++) {
        const row = o * (layer.inn + 1);
        for (let i = 0; i < layer.inn; i++) {
          layer.grad[row + i] += errors[o] * before[i];
          earlier[i] += errors[o] * layer.w[row + i];
        }
        layer.grad[row + layer.inn] += errors[o];
      }
      // The slope of tanh is 1 - value * value
      errors = earlier.map((e, i) => e * (1 - before[i] * before[i]));
    }
  }

  // LEARN: look at every point once, then move each weight a little (Adam method)
  learn(points, rate = 0.01) {
    let loss = 0, right = 0;
    for (const p of points) {
      const answer = this.forward(p.x, p.y);
      loss -= Math.log(Math.max(1e-9, p.blue ? answer : 1 - answer));
      right += (answer > 0.5) === p.blue;
      this.backward((answer - (p.blue ? 1 : 0)) / points.length);
    }
    this.steps++;
    const fixM = 1 - 0.9 ** this.steps, fixV = 1 - 0.999 ** this.steps;
    for (const { w, grad, m, v } of this.layers) {
      for (let k = 0; k < w.length; k++) {
        m[k] = 0.9 * m[k] + 0.1 * grad[k];
        v[k] = 0.999 * v[k] + 0.001 * grad[k] * grad[k];
        w[k] -= (rate * (m[k] / fixM)) / (Math.sqrt(v[k] / fixV) + 1e-8);
        grad[k] = 0;
      }
    }
    return { loss: loss / points.length, accuracy: right / points.length };
  }
}

// A random number that is usually close to 0 (the bell curve)
function randomNormal() {
  return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
}

// Ready-made puzzles. Every point has x and y from -1 to 1, and a colour.
const PATTERNS = {
  Circle: () => Array.from({ length: 160 }, (_, i) => {
    const blue = i % 2 === 0, angle = Math.random() * 2 * Math.PI;
    const far = blue ? Math.random() * 0.38 : 0.6 + Math.random() * 0.3;
    return { x: Math.cos(angle) * far, y: Math.sin(angle) * far, blue };
  }),
  Corners: () => Array.from({ length: 160 }, () => {
    const place = () => (Math.random() < 0.5 ? -1 : 1) * (0.12 + Math.random() * 0.75);
    const x = place(), y = place();
    return { x, y, blue: x * y > 0 };
  }),
  Spiral: () => Array.from({ length: 200 }, (_, i) => {
    const blue = i % 2 === 0, far = 0.08 + (i / 200) * 0.82;
    const angle = far * 8.5 + (blue ? 0 : Math.PI);
    return { x: Math.cos(angle) * far + randomNormal() * 0.015, y: Math.sin(angle) * far + randomNormal() * 0.015, blue };
  }),
};

function startNeural(box, win) {
  const MAX_STEPS = 3000, GRID = 56;
  const canvas = $("canvas", box), pen = canvas.getContext("2d"), size = canvas.width;
  const small = document.createElement("canvas");
  small.width = small.height = GRID;
  const smallPen = small.getContext("2d"), picture = smallPen.createImageData(GRID, GRID);
  const playButton = $(".nn-play", box);
  let points = [], net, running = false, frame = 0, lastTime = 0, learned = false, pattern = "Circle", blueBrush = true;

  const show = (result) => {
    $(".nn-steps", box).textContent = net.steps;
    $(".nn-loss", box).textContent = result ? result.loss.toFixed(3) : "-";
    $(".nn-right", box).textContent = result ? Math.round(result.accuracy * 100) + "%" : "-";
  };

  const draw = () => {
    // Ask the network about every square, and colour it with the answer
    for (let r = 0; r < GRID; r++) for (let c = 0; c < GRID; c++) {
      const a = net.forward(((c + 0.5) / GRID) * 2 - 1, ((r + 0.5) / GRID) * 2 - 1);
      const k = (r * GRID + c) * 4;
      picture.data[k] = 190 - 160 * a;
      picture.data[k + 1] = 92 + 8 * a;
      picture.data[k + 2] = 40 + 145 * a;
      picture.data[k + 3] = 255;
    }
    smallPen.putImageData(picture, 0, 0);
    pen.imageSmoothingEnabled = true;
    pen.drawImage(small, 0, 0, size, size);
    for (const p of points) {
      pen.beginPath();
      pen.arc(((p.x + 1) / 2) * size, ((p.y + 1) / 2) * size, 6, 0, 2 * Math.PI);
      pen.fillStyle = p.blue ? "#8fd0ff" : "#ffc48a";
      pen.fill();
      pen.lineWidth = 2;
      pen.strokeStyle = "#10131c";
      pen.stroke();
    }
  };

  const setRunning = (on) => {
    running = on;
    playButton.textContent = on ? "Pause" : "Train";
    cancelAnimationFrame(frame);
    lastTime = performance.now();
    if (on) frame = requestAnimationFrame(loop);
  };

  function loop(now) {
    if (!running) return;
    // About 60 steps a second, on fast and slow screens alike
    const steps = Math.min(20, Math.max(1, Math.round((now - lastTime) / 16)));
    lastTime = now;
    if (!win.hidden) {                            // rest while minimized
      let result;
      for (let i = 0; i < steps; i++) result = net.learn(points);
      show(result);
      draw();
      if (net.steps >= MAX_STEPS || result.loss < 0.01) {
        learned = true;
        $(".nn-hint", box).textContent = `Finished after ${net.steps} steps with ${Math.round(result.accuracy * 100)}% correct. Press Train to start again.`;
        return setRunning(false);
      }
    }
    frame = requestAnimationFrame(loop);
  }

  const reset = () => {
    setRunning(false);
    learned = false;
    net = new Network([2, 16, 16, 1]);
    show();
    draw();
  };

  const mark = () => {
    box.querySelectorAll("[data-pattern]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pattern === pattern));
    box.querySelectorAll("[data-brush]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.brush === "blue") === blueBrush));
  };

  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.pattern) {
      pattern = b.dataset.pattern;
      points = PATTERNS[pattern]?.() ?? [];       // "Empty" has no ready-made points
      reset();
    } else if (b.dataset.brush) blueBrush = b.dataset.brush === "blue";
    else if (b.classList.contains("nn-reset")) reset();
    else if (b === playButton) {
      const bothColours = points.some((p) => p.blue) && points.some((p) => !p.blue);
      $(".nn-hint", box).textContent = bothColours
        ? "Click the picture to add your own points." : "Add at least one blue and one orange point first.";
      if (bothColours) {
        if (!running && learned) reset();
        setRunning(!running);
      }
    }
    mark();
  });

  canvas.addEventListener("click", (e) => {
    const r = canvas.getBoundingClientRect();
    points.push({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1, blue: blueBrush });
    learned = false;                              // keep learning with the new point
    draw();
  });
  win.addEventListener("closed", () => setRunning(false));

  points = PATTERNS[pattern]();
  mark();
  reset();
}
