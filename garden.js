/* The garden at the bottom of the page: sunflowers, a watering can, bugs,
   butterflies and a rabbit. All of it is painted by the code below, as sharp as the screen allows; there are no image
   files. Water makes the flowers grow and bloom. */
(() => {
  const garden = document.querySelector(".garden");
  const field = garden.querySelector(".garden-field");
  const canvas = field.querySelector("canvas");
  const score = garden.querySelector(".score");
  const ctx = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const FIELD = 288; // CSS pixels, same as the 18rem height
  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (n) => Math.floor(Math.random() * n);
  // Random numbers that repeat for the same seed: a redraw gives the same picture
  function seeded(seed) {
    return () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- Painting ---------- */
  let sharp = 1; // screen pixels per CSS pixel
  let night = false;
  // At night every colour moves towards dark blue
  function tone(hex) {
    if (!night) return hex;
    const n = parseInt(hex.slice(1), 16);
    return "rgb(" + [n >> 16, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v * 0.66 + [14, 26, 52][i] * 0.34)) + ")";
  }
  // A picture of w by h CSS pixels, painted once and then reused
  function picture(w, h, paintOn, to = document.createElement("canvas")) {
    to.width = Math.ceil(w * sharp);
    to.height = Math.ceil(h * sharp);
    const g = to.getContext("2d");
    g.scale(sharp, sharp);
    g.lineCap = g.lineJoin = "round";
    paintOn(g);
    return { image: to, w, h };
  }
  const show = (g, pic, x, y) => g.drawImage(pic.image, x, y, pic.w, pic.h);
  function blend(gradient, colours) {
    colours.forEach(([at, hex]) => gradient.addColorStop(at, tone(hex)));
    return gradient;
  }

  /* ---------- Sunflower heads ---------- */
  function petal(g, from, to, wide) {
    const l = to - from;
    g.beginPath();
    g.moveTo(from, 0);
    g.bezierCurveTo(from + l * 0.25, -wide * 1.15, from + l * 0.7, -wide * 1.05, to, 0);
    g.bezierCurveTo(from + l * 0.7, wide * 1.05, from + l * 0.25, wide * 1.15, from, 0);
  }
  function paintHead(R, seed) {
    const rnd = seeded(seed);
    const size = 2 * R + 6;
    return picture(size, size, (g) => {
      const disc = R * 0.42;
      const petals = Math.round(R * 0.2 + 11);
      const turn = rnd() * TAU;
      g.translate(size / 2, size / 2);
      const ring = (reach, wide, shift, colours, edge) => {
        const fill = blend(g.createRadialGradient(0, 0, disc * 0.7, 0, 0, R), colours);
        for (let i = 0; i < petals; i++) {
          g.save();
          g.rotate(turn + ((i + shift + (rnd() - 0.5) * 0.3) * TAU) / petals);
          const to = R * reach * (0.92 + rnd() * 0.1);
          petal(g, disc * 0.6, to, wide * (0.92 + rnd() * 0.16));
          g.fillStyle = fill;
          g.fill();
          g.strokeStyle = tone(edge);
          g.globalAlpha = 0.45;
          g.lineWidth = 0.6;
          g.stroke();
          // Two soft folds along the petal
          g.globalAlpha = 0.28;
          g.beginPath();
          g.moveTo(disc, -wide * 0.22);
          g.quadraticCurveTo(to * 0.7, -wide * 0.4, to * 0.9, -0.3);
          g.moveTo(disc, wide * 0.25);
          g.quadraticCurveTo(to * 0.66, wide * 0.4, to * 0.86, 0.4);
          g.stroke();
          g.restore();
        }
      };
      ring(1, R * 0.17, 0.5, [[0, "#b85f06"], [0.45, "#e48f0c"], [1, "#f7b01e"]], "#8f4a04");
      ring(0.92, R * 0.165, 0, [[0, "#ea8a0a"], [0.35, "#fdb515"], [0.75, "#ffd23a"], [1, "#ffe882"]], "#b86a07");
      // The disc: a soft shadow, then seeds in the spiral real sunflowers have
      g.fillStyle = blend(g.createRadialGradient(0, 0, disc * 0.9, 0, 0, disc * 1.35), [[0, "#7a3d08"], [1, "#7a3d08"]]);
      g.globalAlpha = 0.28;
      g.beginPath();
      g.arc(0, R * 0.02, disc * 1.14, 0, TAU);
      g.fill();
      g.globalAlpha = 1;
      g.fillStyle = blend(g.createRadialGradient(-disc * 0.2, -disc * 0.25, 0, 0, 0, disc), [[0, "#6d4a1c"], [0.45, "#4a2610"], [0.8, "#6b3913"], [1, "#3b1c0a"]]);
      g.beginPath();
      g.arc(0, 0, disc, 0, TAU);
      g.fill();
      const seeds = Math.round(R * 6);
      for (let i = 0; i < seeds; i++) {
        const far = Math.sqrt((i + 0.5) / seeds);
        const a = i * 2.39996 + turn;
        g.fillStyle = tone(far > 0.82 ? "#d99a35" : far > 0.5 ? "#a3682a" : far > 0.28 ? "#7d4b1f" : "#94913c");
        g.beginPath();
        g.arc(Math.cos(a) * far * disc * 0.95, Math.sin(a) * far * disc * 0.95, R * (far > 0.82 ? 0.027 : 0.022), 0, TAU);
        g.fill();
      }
    });
  }

  /* ---------- Leaves ---------- */
  // Points to the right, with its stalk at 2, h / 2
  function paintLeaf(l, wide) {
    return picture(l + 4, wide * 2 + 4, (g) => {
      g.translate(2, wide + 2);
      const half = (side) => {
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(l * 0.16, side * wide * 1.35, l * 0.58, side * wide * 1.05, l, 0);
        g.quadraticCurveTo(l * 0.5, side * wide * 0.1, 0, 0);
      };
      half(1);
      g.fillStyle = blend(g.createLinearGradient(0, 0, l, wide), [[0, "#1f6a34"], [1, "#3f9a49"]]);
      g.fill();
      half(-1);
      g.fillStyle = blend(g.createLinearGradient(0, 0, l, -wide), [[0, "#38904a"], [1, "#7cc863"]]);
      g.fill();
      g.strokeStyle = tone("#b9e59a");
      g.globalAlpha = 0.55;
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(l * 0.92, 0);
      g.stroke();
      g.globalAlpha = 0.3;
      g.lineWidth = 0.6;
      g.beginPath();
      [0.2, 0.38, 0.56].forEach((at) => {
        [-1, 1].forEach((side) => {
          g.moveTo(l * at, 0);
          g.quadraticCurveTo(l * (at + 0.1), side * wide * 0.3, l * (at + 0.2), side * wide * 0.6 * (1.1 - at));
        });
      });
      g.stroke();
    });
  }
  function paintBud() {
    return picture(40, 40, (g) => {
      g.translate(20, 26);
      const spike = (a, l, wide, colours) => {
        g.save();
        g.rotate(a);
        petal(g, 0, l, wide);
        g.fillStyle = blend(g.createLinearGradient(0, 0, l, 0), colours);
        g.fill();
        g.strokeStyle = tone(colours[0][1]);
        g.globalAlpha = 0.5;
        g.lineWidth = 0.6;
        g.stroke();
        g.restore();
      };
      [-2.15, -1, -1.85, -1.3, -1.57].forEach((a) => spike(a, 21, 4.2, [[0, "#e08a0a"], [0.6, "#fdbb1c"], [1, "#ffe06a"]]));
      [-2.9, -0.24, -2.5, -0.64, -2.1, -1.04, -1.57].forEach((a) => spike(a, 15, 4.6, [[0, "#1f6a34"], [1, "#6fbf5d"]]));
    });
  }
  let heads; // small and big, a few of each
  let leaves;
  let bud;

  /* ---------- Bushes along the ground ---------- */
  function paintBushes(seed, height, tones, blossoms) {
    const rnd = seeded(seed);
    // A soft, uneven outline
    const top = (x) => height * (0.72 + 0.16 * Math.sin(x / 62 + seed) + 0.12 * Math.sin(x / 26 + seed * 2));
    return picture(wide, FIELD, (g) => {
      g.beginPath();
      g.moveTo(0, FIELD);
      for (let x = 0; x <= wide + 8; x += 8) g.lineTo(x, FIELD - top(x) + 9);
      g.lineTo(wide + 8, FIELD);
      g.fillStyle = tone(tones[0][0]);
      g.fill();
      const colours = tones.map((t) => t.map(tone));
      const total = Math.round((wide * height) / 85);
      for (let i = 0; i < total; i++) {
        // From the top edge down, so lower leaves cover the ones behind them
        const depth = i / total;
        const x = rnd() * wide;
        const [shade, light] = colours[Math.floor(rnd() * colours.length)];
        const l = 13 + rnd() * 11;
        const w = rnd() < 0.25 ? 1.6 : 3 + rnd() * 2.2; // some are blades of grass
        g.save();
        g.translate(x, FIELD - top(x) * (1 - depth) + rnd() * 8);
        g.rotate(-Math.PI / 2 + (rnd() - 0.5) * 2.5);
        petal(g, 0, l, w);
        g.fillStyle = shade;
        g.fill();
        g.beginPath();
        g.moveTo(0, 0);
        g.bezierCurveTo(l * 0.25, -w * 1.15, l * 0.7, -w * 1.05, l, 0);
        g.fillStyle = light;
        g.fill();
        g.restore();
      }
      const kinds = [["#ffffff", "#ffc93c"], ["#ff9fb6", "#fff0b8"], ["#a9bcff", "#ffffff"], ["#ffb98a", "#fff0b8"]].map((k) => k.map(tone));
      for (let i = 0; i < wide * blossoms; i++) {
        const x = rnd() * wide;
        const y = FIELD - 5 - rnd() * (top(x) - 12);
        const [leafColour, middle] = kinds[Math.floor(rnd() * kinds.length)];
        const r = 1.3 + rnd() * 0.7;
        const turn = rnd() * TAU;
        g.fillStyle = leafColour;
        g.beginPath();
        for (let k = 0; k < 5; k++) {
          const a = turn + (k * TAU) / 5;
          g.moveTo(x + Math.cos(a) * r * 1.3 + r, y + Math.sin(a) * r * 1.3);
          g.arc(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, r, 0, TAU);
        }
        g.fill();
        g.fillStyle = middle;
        g.beginPath();
        g.arc(x, y, r * 0.8, 0, TAU);
        g.fill();
      }
    });
  }

  /* ---------- Bug and watering can: their colours stay bright at night ---------- */
  function paintBug(to) {
    // Ladybirds by day, fireflies at night
    const c = night
      ? { leg: "#6b5c22", head: "#3a3112", light: "#fff9c4", shell: "#ffe04a", dark: "#d99f1c", spot: "#6b5312" }
      : { leg: "#2a2230", head: "#221c2a", light: "#ff8a7a", shell: "#e63238", dark: "#a3162a", spot: "#2a1c24" };
    picture(32, 32, (g) => {
      g.translate(16, 0);
      g.strokeStyle = c.leg;
      g.lineWidth = 1.5;
      g.beginPath();
      [-1, 1].forEach((s) => {
        [[13, 9], [18, 18], [22, 27]].forEach(([y, end]) => {
          g.moveTo(s * 8, y);
          g.quadraticCurveTo(s * 13, y - 1, s * 14.5, end);
        });
        g.moveTo(s * 2, 5);
        g.quadraticCurveTo(s * 3, 2, s * 6, 1.2);
      });
      g.stroke();
      oval(g, 0, 7.6, 6.2, 4.8, c.head);
      const shell = g.createRadialGradient(-4, 13, 1, 0, 18, 13);
      shell.addColorStop(0, c.light);
      shell.addColorStop(0.4, c.shell);
      shell.addColorStop(1, c.dark);
      oval(g, 0, 18.4, 10.4, 11, shell);
      g.strokeStyle = c.spot;
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(0, 8);
      g.lineTo(0, 29);
      g.stroke();
      [[5, 14, 2.2], [6, 20.5, 2], [3, 25, 1.6]].forEach(([x, y, r]) => [-1, 1].forEach((s) => oval(g, s * x, y, r, r, c.spot)));
      g.globalAlpha = 0.6;
      oval(g, -4.4, 11.4, 2, 1.2, "#ffffff");
      g.globalAlpha = 1;
      [-1, 1].forEach((s) => oval(g, s * 2.8, 5.8, 1.2, 1.2, "#ffffff"));
    }, to);
  }
  function paintCan(to) {
    picture(64, 40, (g) => {
      const metal = g.createLinearGradient(20, 0, 50, 0);
      [[0, "#1f9d8f"], [0.22, "#8be8da"], [0.42, "#39bfae"], [1, "#0f766e"]].forEach(([at, c]) => metal.addColorStop(at, c));
      // Handles
      g.strokeStyle = "#11827a";
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(25, 13);
      g.bezierCurveTo(27, 0, 43, 0, 45, 13);
      g.moveTo(47, 17);
      g.bezierCurveTo(63, 13, 63, 33, 47, 32);
      g.stroke();
      // Spout and rose
      g.fillStyle = "#1a9487";
      g.beginPath();
      g.moveTo(6, 11);
      g.lineTo(10, 8);
      g.lineTo(24, 22);
      g.lineTo(24, 33);
      g.closePath();
      g.fill();
      g.save();
      g.translate(7, 9);
      g.rotate(-0.72);
      g.fillStyle = "#0f766e";
      g.beginPath();
      g.ellipse(0, 0, 6.2, 2.6, 0, 0, TAU);
      g.fill();
      g.fillStyle = "#8be8da";
      g.beginPath();
      g.ellipse(0, -0.9, 4.6, 1.3, 0, 0, TAU);
      g.fill();
      g.restore();
      // Body
      g.fillStyle = metal;
      g.beginPath();
      g.moveTo(21, 13);
      g.lineTo(49, 13);
      g.lineTo(47, 36);
      g.quadraticCurveTo(46.6, 39, 43, 39);
      g.lineTo(27, 39);
      g.quadraticCurveTo(23.4, 39, 23, 36);
      g.closePath();
      g.fill();
      g.fillStyle = "#0f766e";
      g.beginPath();
      g.ellipse(35, 13, 14, 2.4, 0, 0, TAU);
      g.fill();
      g.strokeStyle = "rgba(255, 255, 255, 0.35)";
      g.lineWidth = 1;
      g.beginPath();
      g.moveTo(22.8, 31);
      g.quadraticCurveTo(35, 34, 47, 31);
      g.stroke();
    }, to);
  }

  /* ---------- Rabbit and butterflies ---------- */
  const oval = (g, x, y, rx, ry, colour, turn = 0) => {
    g.fillStyle = colour;
    g.beginPath();
    g.ellipse(x, y, rx, ry, turn, 0, TAU);
    g.fill();
  };
  // Looks to the right, with its feet on the lower edge
  function paintRabbit() {
    return picture(54, 46, (g) => {
      g.scale(0.82, 0.82);
      const fur = (x, y, r) => blend(g.createRadialGradient(x, y, 1, x, y, r), [[0, "#e6c19a"], [0.6, "#cb9c6e"], [1, "#a97849"]]);
      oval(g, 8, 39, 6.5, 6, tone("#fff6ea")); // tail
      oval(g, 27, 39, 19, 14.5, fur(24, 30, 26));
      oval(g, 40, 48, 4.4, 7, tone("#c39264"), -0.15); // front leg
      oval(g, 43, 53, 6, 2.6, tone("#e9cba8"));
      oval(g, 20, 43, 12, 10.5, fur(18, 38, 17)); // back leg
      oval(g, 23, 53, 10, 3, tone("#e9cba8"));
      oval(g, 38, 38, 6.5, 8, tone("#f3dfc6"), -0.4); // chest
      oval(g, 45, 25, 12, 10.8, fur(44, 20, 18));
      oval(g, 51.5, 29, 6, 4.8, tone("#f8ead8")); // cheek
      oval(g, 45, 31, 2.8, 1.8, tone("#f3a99b"));
      oval(g, 48, 23, 2.1, 2.5, "#2b1c16");
      oval(g, 48.8, 22, 0.8, 0.8, "#ffffff");
      oval(g, 56.6, 26.4, 1.7, 1.3, tone("#e47f7f"));
      g.strokeStyle = tone("#8a5f3b");
      g.lineWidth = 0.8;
      g.beginPath();
      g.moveTo(55.5, 28);
      g.quadraticCurveTo(54.5, 31, 52, 30.4);
      g.stroke();
    });
  }
  // Points to the right, with its root at 1, 6
  function paintEar() {
    return picture(24, 12, (g) => {
      g.translate(1, 6);
      petal(g, 0, 22, 5.4);
      g.fillStyle = tone("#b98757");
      g.fill();
      petal(g, 3, 19, 3);
      g.fillStyle = tone("#f2b9a8");
      g.fill();
    });
  }
  // The right wings, with the body at 1, 13; the left ones are mirrored
  function paintWings([dark, body, light]) {
    return picture(18, 26, (g) => {
      g.translate(1, 13);
      const wing = (draw) => {
        g.beginPath();
        g.moveTo(0, 0);
        draw();
        g.fillStyle = blend(g.createRadialGradient(0, 0, 1, 0, 0, 17), [[0, light], [0.55, body], [0.85, dark], [1, dark]]);
        g.fill();
      };
      wing(() => {
        g.bezierCurveTo(5, 3, 13, 5, 11, 9);
        g.bezierCurveTo(8, 13, 2, 10, 0, 0);
      });
      wing(() => {
        g.bezierCurveTo(1, -9, 9, -14, 15, -11);
        g.bezierCurveTo(17, -5, 9, 1, 0, 0);
      });
      [[12.4, -8.6, 1.1], [10.2, -3.4, 0.8], [8.4, 7.2, 1]].forEach(([x, y, r]) => oval(g, x, y, r, r, tone("#ffffff")));
    });
  }
  let rabbitArt;
  let ear;

  let wide = 0;
  let back;
  let front;
  let fringe; // low grass in front of the rabbit
  let flowers = [];

  /* ---------- Sunflowers: sprout, bud, small bloom, big bloom ---------- */
  const TOP_STAGE = 3;
  // at: 0..1 across the field, so flowers keep their place when it is resized
  function addFlower(at, stage) {
    const f = { at, stage, h: 0, full: rand(116, 224), phase: rand(0, 6), seed: pick(1e6), open: 1, leaves: [] };
    let side = pick(2) ? 1 : -1;
    // Leaves take turns left and right; "down" is the distance below the flower
    for (let down = rand(38, 50); down < f.full - 16; down += rand(20, 32)) {
      f.leaves.push({ down, side, tilt: rand(-0.5, -0.05), kind: pick(4) });
      side = -side;
    }
    f.h = goal(f);
    flowers.push(f);
    flowers.sort((a, b) => b.full - a.full); // tall ones behind
    return f;
  }
  const goal = (f) => f.full * [0.45, 0.68, 0.85, 1][f.stage];
  const near = (at, reach) => flowers.filter((f) => Math.abs(f.at - at) * field.clientWidth < reach);
  function growNear(at, reach) {
    near(at, reach).forEach((f) => {
      if (f.stage === TOP_STAGE) return;
      f.stage++;
      f.open = 0; // the new flower unfolds
    });
    // Watering bare grass brings up a new sprout, if there is room for one
    if (!near(at, 20).length) addFlower(at, 0).h = 0;
  }
  const swayOf = (f, t) => (calm.matches ? 0 : Math.sin(t / 1100 + f.phase) * (f.stage === 0 ? 1.5 : 5));
  function drawFlower(f, t) {
    const x = f.at * wide;
    const top = FIELD - 4 - f.h;
    const sway = swayOf(f, t);
    // The stem bends: still at the ground, moving most at the top
    const bend = (down) => sway * Math.max(0, 1 - down / f.h) ** 2;
    const stem = (shift, width, colour) => {
      ctx.beginPath();
      ctx.moveTo(x + shift, FIELD);
      ctx.quadraticCurveTo(x + shift, top + f.h / 2, x + shift + sway, top);
      ctx.lineWidth = width;
      ctx.strokeStyle = tone(colour);
      ctx.stroke();
    };
    stem(0, 5, "#2c7d3d");
    stem(-1, 2, "#74bf60");
    f.leaves.forEach((l) => {
      if (l.down > f.h - 8) return;
      const pic = leaves[l.kind];
      ctx.save();
      ctx.translate(x + bend(l.down) + l.side, top + l.down);
      ctx.scale(l.side, 1);
      ctx.rotate(l.tilt + sway * 0.008 * l.side);
      show(ctx, pic, -2, -pic.h / 2);
      ctx.restore();
    });
    ctx.save();
    ctx.translate(x + sway, top);
    ctx.rotate(sway * 0.012);
    if (f.stage === 0) {
      [[1, -0.6, 0], [-1, -0.6, 1], [1, -1.2, 2]].forEach(([side, tilt, kind]) => {
        ctx.save();
        ctx.scale(side * 0.85, 0.85);
        ctx.rotate(tilt);
        show(ctx, leaves[kind], -2, -leaves[kind].h / 2);
        ctx.restore();
      });
    } else {
      const head = f.stage === 1 ? bud : heads[f.stage - 2][f.seed % heads[0].length];
      const size = 0.55 + 0.45 * (1 - (1 - f.open) ** 3);
      ctx.scale(size, size);
      show(ctx, head, -head.w / 2, -head.h / 2);
    }
    ctx.restore();
  }

  /* ---------- The rabbit sits, looks around and hops a little further ---------- */
  const rabbit = { at: rand(0.15, 0.85), side: 1, wait: rand(1500, 3000), hops: 0, hop: 1 };
  const HOP = 26; // CSS pixels per hop
  function hopAway(side) {
    if (rabbit.hops) return;
    rabbit.side = side;
    rabbit.hops = 2 + pick(4);
    rabbit.hop = 0;
  }
  function drawRabbit(t, dt) {
    const r = rabbit;
    if (!calm.matches) {
      if (r.hops) {
        const step = Math.min(1 - r.hop, dt / 380);
        r.hop += step;
        r.at += (r.side * HOP * step) / wide;
        if (r.hop >= 1 - 1e-6) {
          r.hop = 0;
          r.hops--;
          if (!r.hops) r.wait = rand(2500, 7000);
        }
      } else if ((r.wait -= dt) < 0) hopAway(pick(4) ? r.side : -r.side);
      // Turn back before the edge
      if (r.at * wide < 40) r.side = 1;
      if (r.at * wide > wide - 40) r.side = -1;
    }
    const air = r.hops ? Math.sin(r.hop * Math.PI) : 0;
    ctx.save();
    ctx.translate(r.at * wide, FIELD - 10 - air * 15);
    ctx.scale(r.side, 1);
    ctx.rotate(r.hops ? (r.hop - 0.5) * 0.35 : 0);
    ctx.scale(1 + air * 0.08, 1 - air * 0.05);
    // Ears: up while it sits, with a twitch now and then; back while it hops
    const twitch = calm.matches || t % 2900 > 260 ? 0 : Math.sin((t % 2900) / 20) * 0.12;
    [-2.05, -1.62].forEach((angle, i) => {
      ctx.save();
      ctx.translate(5 + i * 4, -30);
      ctx.rotate(angle - air * 0.7 + (i ? twitch : 0));
      show(ctx, ear, -1, -ear.h / 2);
      ctx.restore();
    });
    show(ctx, rabbitArt, -rabbitArt.w / 2, -rabbitArt.h);
    ctx.restore();
  }

  /* ---------- Butterflies fly from flower to flower ---------- */
  const butterflies = [
    { colours: ["#4a3aa8", "#7f78f0", "#d3d0ff"] },
    { colours: ["#b8325f", "#f5769a", "#ffd6de"] },
  ].map((b, i) => ({ ...b, x: 0, y: 0, from: null, to: null, trip: 1, time: 1, rest: i * 1800 + 900, phase: i * 2 }));
  // Where a butterfly sits: on top of the flower
  const perch = (f, t) => [f.at * wide + swayOf(f, t), FIELD - 4 - f.h - (f.stage === 1 ? 14 : 20)];
  function flyOn(b) {
    const free = flowers.filter((f) => f.stage > 0 && !butterflies.some((o) => o.to === f));
    if (!free.length) return;
    // Mostly to a flower nearby, so the flight stays calm
    const reach = free.filter((f) => Math.abs(f.at * wide - b.x) < 420);
    const list = reach.length ? reach : free;
    b.from = [b.x, b.y];
    b.to = list[pick(list.length)];
    b.time = 1600 + Math.abs(b.to.at * wide - b.x) * 9;
    b.trip = 0;
    b.rest = rand(2500, 5500);
  }
  function drawButterfly(b, t, dt) {
    if (!b.to) {
      b.x = rand(0, wide);
      flyOn(b);
      if (!b.to) return;
      b.trip = 1;
    }
    const [px, py] = perch(b.to, t);
    if (!calm.matches) {
      if (b.trip < 1) b.trip = Math.min(1, b.trip + dt / b.time);
      else if ((b.rest -= dt) < 0) flyOn(b);
    }
    const flying = b.trip < 1;
    let tilt = 0;
    if (flying) {
      const e = b.trip * b.trip * (3 - 2 * b.trip);
      const flutter = Math.sin(b.trip * Math.PI);
      const x = b.from[0] + (px - b.from[0]) * e + Math.sin(t / 310 + b.phase) * 9 * flutter;
      const y = b.from[1] + (py - b.from[1]) * e - flutter * 34 + Math.sin(t / 170 + b.phase) * 6 * flutter;
      tilt = Math.max(-0.7, Math.min(0.7, (px - b.from[0]) / 160)) * flutter;
      b.x = x;
      b.y = Math.max(14, y);
    } else {
      b.x = px;
      b.y = py;
    }
    // Quick wing beats in the air, slow ones on a flower
    const beat = calm.matches ? 0.8 : 0.58 + 0.42 * Math.sin(t / (flying ? 45 : 420) + b.phase);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(tilt + 0.15);
    [1, -1].forEach((side) => {
      ctx.save();
      ctx.scale(side * beat, 1);
      show(ctx, b.art, -1, -13);
      ctx.restore();
    });
    oval(ctx, 0, 0, 1.3, 6, night ? "#c9c3e6" : "#2d2438");
    ctx.strokeStyle = night ? "#c9c3e6" : "#2d2438";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    [1, -1].forEach((side) => {
      ctx.moveTo(0, -5);
      ctx.quadraticCurveTo(side * 1, -9, side * 3.6, -11);
    });
    ctx.stroke();
    ctx.restore();
  }
  // Water nearby: the rabbit hops off and butterflies look for another flower
  function startle(x) {
    if (calm.matches) return;
    const gap = rabbit.at * wide - x;
    if (Math.abs(gap) < 70) hopAway(gap < 0 ? -1 : 1);
    butterflies.forEach((b) => {
      if (b.trip >= 1 && Math.abs(b.x - x) < 50) flyOn(b);
    });
  }

  /* ---------- Water ---------- */
  let drops = [];
  function drawDrops(dt) {
    ctx.strokeStyle = night ? "#a9d6ff" : "#4aa8f5";
    drops = drops.filter((d) => {
      d.wait -= dt;
      if (d.wait > 0) return true;
      ctx.beginPath();
      if (d.splash === undefined) {
        d.v += dt * 0.0024;
        d.x += d.vx * dt;
        d.y += d.v * dt;
        ctx.lineWidth = 2.4;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.vx * 12, d.y - 5);
        if (d.y > d.ground) d.splash = 0;
      } else {
        // A small ring where the drop lands
        d.splash += dt / 260;
        if (d.splash >= 1) return false;
        ctx.globalAlpha = 1 - d.splash;
        ctx.lineWidth = 1.2;
        ctx.ellipse(d.x, d.ground, 2 + d.splash * 6, 1 + d.splash * 2, 0, 0, TAU);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;
      return true;
    });
  }
  let lastDraw = 0;
  function draw(t) {
    const dt = Math.min(100, Math.max(0, t - lastDraw));
    lastDraw = t;
    ctx.clearRect(0, 0, wide, FIELD);
    show(ctx, back, 0, 0);
    flowers.forEach((f) => {
      const to = goal(f);
      f.h = calm.matches ? to : Math.min(to, f.h + dt * 0.08);
      f.open = calm.matches ? 1 : Math.min(1, f.open + dt / 700);
      drawFlower(f, t);
    });
    show(ctx, front, 0, 0);
    drawRabbit(t, dt);
    show(ctx, fringe, 0, 0);
    butterflies.forEach((b) => drawButterfly(b, t, dt));
    drawDrops(dt);
  }

  function paint() {
    night = document.documentElement.dataset.theme === "dark";
    heads = [20, 30].map((R) => [1, 2, 3, 4, 5].map((s) => paintHead(R + (s % 3), s * 97 + R)));
    leaves = [[29, 8], [33, 9.5], [26, 8.5], [36, 9]].map(([l, w]) => paintLeaf(l, w));
    bud = paintBud();
    // Pairs of shade and light, from dark to bright
    const tones = [["#256b33", "#358a42"], ["#2f7d39", "#4ea04a"], ["#3f9142", "#74bd55"], ["#5aa546", "#a5d765"]];
    back = paintBushes(11, 76, tones.slice(0, 3), 0);
    front = paintBushes(29, 50, tones, 0.09);
    fringe = paintBushes(47, 20, tones, 0.04);
    rabbitArt = paintRabbit();
    ear = paintEar();
    butterflies.forEach((b) => (b.art = paintWings(b.colours)));
    bugs.forEach((b) => paintBug(b.art));
    paintCan(can);
  }
  function resize() {
    const width = field.clientWidth;
    const pixels = Math.min(2, Math.max(1, devicePixelRatio));
    if (width === wide && pixels === sharp) return;
    wide = width;
    sharp = pixels;
    canvas.width = Math.ceil(wide * sharp);
    canvas.height = FIELD * sharp;
    canvas.style.width = canvas.width / sharp + "px";
    canvas.style.height = FIELD + "px";
    ctx.setTransform(sharp, 0, 0, sharp, 0, 0);
    ctx.lineCap = "round";
    if (!flowers.length) {
      const n = Math.max(9, Math.round(width / 40));
      // Mostly in bloom, with a few that still need water
      for (let i = 0; i < n; i++) addFlower((i + rand(0.2, 0.8)) / n, [3, 2, 3, 1, 3, 2, 0, 3, 1, 2, 3][i % 11]);
    }
    paint();
    draw(performance.now());
  }

  /* ---------- Bugs: real buttons, so they also work with a keyboard ---------- */
  let caught = 0;
  let watered = 0;
  const count = (n, one, many) => n + " " + (n === 1 ? one : many);
  const indonesian = () => document.documentElement.lang === "id";
  function showScore() {
    score.textContent = indonesian()
      ? `Disiram ${watered} kali, ${caught} kumbang tertangkap`
      : `Watered ${count(watered, "time", "times")}, ${count(caught, "bug", "bugs")} caught`;
  }
  const bugs = Array.from({ length: 3 }, (_, i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "bug";
    const art = document.createElement("canvas");
    el.append(art);
    field.append(el);
    const bug = { el, art, x: 0, y: 0, angle: 0, turn: 0 };
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      catchBug(bug);
    });
    return bug;
  });
  const LOW = 110; // the highest a bug climbs, from the top of the field
  function place(bug) {
    bug.x = rand(0.08, 0.92) * field.clientWidth;
    bug.y = rand(LOW, FIELD - 40);
    bug.angle = rand(0, Math.PI * 2);
    move(bug);
  }
  function move(bug) {
    bug.el.style.transform = `translate(${bug.x - 24}px, ${bug.y - 24}px)`;
    bug.art.style.rotate = bug.angle + Math.PI / 2 + "rad";
  }
  function walk(bug, dt) {
    // Wait while someone points at it or has it focused
    if (bug.el.matches(":hover, :focus-visible, .caught")) return;
    bug.turn += rand(-0.004, 0.004) * dt;
    bug.turn *= 0.95;
    bug.angle += bug.turn * dt * 0.05;
    bug.x += Math.cos(bug.angle) * dt * 0.035;
    bug.y += Math.sin(bug.angle) * dt * 0.035;
    if (bug.x < 24 || bug.x > field.clientWidth - 24) {
      bug.angle = Math.PI - bug.angle;
      bug.x = Math.min(field.clientWidth - 24, Math.max(24, bug.x));
    }
    if (bug.y < LOW || bug.y > FIELD - 28) {
      bug.angle = -bug.angle;
      bug.y = Math.min(FIELD - 28, Math.max(LOW, bug.y));
    }
    move(bug);
  }
  function catchBug(bug) {
    if (bug.el.classList.contains("caught")) return;
    caught++;
    showScore();
    const tag = document.createElement("span");
    tag.className = "found";
    tag.setAttribute("aria-hidden", "true");
    tag.textContent = indonesian() ? `Kumbang #${caught} tertangkap` : `Bug #${caught} caught`;
    tag.style.left = Math.min(field.clientWidth - 75, Math.max(75, bug.x)) + "px";
    tag.style.top = bug.y - 30 + "px";
    field.append(tag);
    setTimeout(() => tag.remove(), 1200);
    bug.el.classList.add("caught");
    setTimeout(() => {
      place(bug);
      bug.el.classList.remove("caught");
    }, 900);
    refresh();
  }

  /* ---------- Watering can ---------- */
  const can = document.createElement("canvas");
  can.className = "can";
  can.setAttribute("aria-hidden", "true");
  field.append(can);
  let resting;
  // The tip of the spout sits at x, y
  function moveCan(x, y) {
    can.style.translate = x + "px " + (y - 10) + "px";
    can.classList.add("shown");
  }
  function pour(x, y) {
    moveCan(x, y);
    can.classList.add("pour");
    clearTimeout(resting);
    resting = setTimeout(() => {
      can.classList.remove("pour");
      if (!field.matches(":hover")) can.classList.remove("shown");
    }, 700);
    if (running) {
      for (let i = 0; i < 34; i++) drops.push({ x: x + rand(-2, 8), y: y + 14, vx: rand(-0.056, 0.024), v: rand(0.04, 0.14), ground: FIELD - rand(14, 40), wait: 120 + i * 15 });
    }
    watered++;
    showScore();
    // The flowers start to grow when the water reaches them
    setTimeout(() => {
      growNear(x / field.clientWidth, 75);
      startle(x);
      refresh();
    }, running ? 550 : 0);
  }
  field.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || can.classList.contains("pour")) return;
    const box = field.getBoundingClientRect();
    moveCan(e.clientX - box.left, e.clientY - box.top);
  });
  field.addEventListener("pointerleave", () => {
    if (!can.classList.contains("pour")) can.classList.remove("shown");
  });
  field.addEventListener("click", (e) => {
    const box = field.getBoundingClientRect();
    // Pour from above the flowers, also when the click is down in the grass
    pour(e.clientX - box.left, Math.min(e.clientY - box.top, 90));
  });
  garden.querySelector(".water").addEventListener("click", () => {
    // Help the flower that needs water most
    const low = Math.min(...flowers.map((f) => f.stage));
    const thirsty = flowers.filter((f) => f.stage === low);
    pour(thirsty[pick(thirsty.length)].at * field.clientWidth, 60);
  });

  /* ---------- Loop: runs only while the garden is on screen ---------- */
  let running = false;
  let last = 0;
  let drawn = 0;
  function frame(t) {
    if (!running) return;
    const dt = Math.min(50, t - last);
    last = t;
    bugs.forEach((b) => walk(b, dt));
    if (t - drawn > 30) {
      drawn = t;
      draw(t);
    }
    requestAnimationFrame(frame);
  }
  // Without motion nothing moves by itself; clicks still redraw the garden
  function refresh() {
    if (!running) draw(performance.now());
  }
  let onScreen = false;
  function update() {
    const run = onScreen && !calm.matches;
    if (run && !running) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
    running = run;
  }
  function theme() {
    paint();
    refresh();
  }

  function language() {
    showScore();
    bugs.forEach((b, i) => b.el.setAttribute("aria-label", (indonesian() ? "Tangkap kumbang " : "Catch bug ") + (i + 1)));
  }

  language();
  resize();
  bugs.forEach(place);
  addEventListener("langchange", language);
  addEventListener("themechange", theme);
  calm.addEventListener("change", update);
  new ResizeObserver(resize).observe(field);
  new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    update();
  }).observe(field);
})();
