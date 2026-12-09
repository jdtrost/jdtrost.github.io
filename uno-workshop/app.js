/* UNO Workshop - a kid-friendly guide to the ELEGOO UNO R3 kit.
   Everything runs in the browser. Data lives in data.js (window.DATA). */
(function () {
  "use strict";
  const D = window.DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PART = Object.fromEntries(D.parts.map((p) => [p.id, p]));
  const LESSON = Object.fromEntries(D.lessons.map((l) => [l.id, l]));

  const WIRE = {
    red: ["#e0403a", "Red"], black: ["#23262b", "Black"], yellow: ["#f2c230", "Yellow"], orange: ["#f08a24", "Orange"],
    green: ["#2fa35a", "Green"], blue: ["#2f6fdb", "Blue"], purple: ["#8a55c9", "Purple"], white: ["#ffffff", "White"],
  };

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = "unoWorkshop.v1";
  let store = { done: {}, checks: {} };
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* storage off: keep in memory */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
    cloudSave();
  };

  /* ---------- Google sign-in + cloud progress (Firebase) ----------
     Turned on only when firebase-config.js has a real config. */
  const cloud = { on: false, user: null, ref: null, timer: null, unsub: null };
  function cloudSave() {
    if (!cloud.ref) return;
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(() => {
      cloud.ref.set({ done: store.done, checks: store.checks, updated: firebase.firestore.FieldValue.serverTimestamp() })
        .catch((e) => console.warn("Could not save progress online:", e));
    }, 600);
  }
  function mergeProgress(remote) {
    // keep everything finished on ANY device
    const done = Object.assign({}, remote.done || {});
    Object.entries(store.done).forEach(([k, v]) => { if (v) done[k] = true; });
    const checks = JSON.parse(JSON.stringify(remote.checks || {}));
    Object.entries(store.checks).forEach(([k, m]) => {
      checks[k] = checks[k] || {};
      Object.entries(m).forEach(([i, v]) => { if (v) checks[k][i] = true; });
    });
    return { done, checks };
  }
  function authBox() {
    const box = document.getElementById("authbox"); if (!box) return;
    if (!cloud.on) { box.innerHTML = ""; return; }
    if (cloud.user) {
      const u = cloud.user, first = (u.displayName || "You").split(" ")[0];
      box.innerHTML = `${u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : ""}<span class="who">Hi, ${esc(first)}!</span><button type="button" class="authbtn" id="signout">Sign out</button>`;
      document.getElementById("signout").addEventListener("click", () => firebase.auth().signOut());
    } else {
      box.innerHTML = `<button type="button" class="authbtn google" id="signin"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Sign in with Google</button>`;
      document.getElementById("signin").addEventListener("click", signIn);
    }
  }
  function signIn() {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    firebase.auth().signInWithPopup(provider).catch((e) => {
      if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) {
        firebase.auth().signInWithRedirect(provider);
      } else if (e && e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") {
        toast("Sign-in didn't work. Try again.");
        console.warn(e);
      }
    });
  }
  function startCloud() {
    const cfg = window.FIREBASE_CONFIG;
    if (!cfg || !cfg.apiKey || !window.firebase || location.protocol === "file:") return;
    try { firebase.initializeApp(cfg); } catch (e) { console.warn("Firebase setup problem:", e); return; }
    cloud.on = true;
    firebase.auth().onAuthStateChanged(async (user) => {
      if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
      cloud.user = user; cloud.ref = null;
      if (user) {
        const ref = firebase.firestore().collection("progress").doc(user.uid);
        try {
          const snap = await ref.get();
          store = Object.assign(store, mergeProgress(snap.exists ? snap.data() : {}));
          cloud.ref = ref; save();
          // live updates when you finish something on another device
          cloud.unsub = ref.onSnapshot((d) => {
            if (d.metadata.hasPendingWrites || !d.exists) return;
            const data = d.data();
            if (JSON.stringify(data.done || {}) === JSON.stringify(store.done) && JSON.stringify(data.checks || {}) === JSON.stringify(store.checks)) return;
            store.done = data.done || {}; store.checks = data.checks || {};
            try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
            const y = window.scrollY; render(); window.scrollTo(0, y);
          });
          toast("Signed in. Your progress saves on every device ☁️");
        } catch (e) { console.warn("Could not load progress:", e); toast("Signed in, but progress couldn't load. Check the Firestore setup."); }
      }
      authBox();
      const y = window.scrollY; render(); window.scrollTo(0, y);
    });
  }

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ---------- the UNO board drawing ---------- */
  const TOP = ["SCL", "SDA", "AREF", "GND_T", "D13", "D12", "D11", "D10", "D9", "D8", "D7", "D6", "D5", "D4", "D3", "D2", "D1", "D0"];
  const BOT = ["IOREF", "RESET", "3V3", "5V", "GND1", "GND2", "VIN", "A0", "A1", "A2", "A3", "A4", "A5"];
  const PWM = { D3: 1, D5: 1, D6: 1, D9: 1, D10: 1, D11: 1 };
  const PIN = {};
  TOP.forEach((n, i) => { PIN[n] = { x: i < 10 ? 222 + i * 22 : 238 + i * 22, y: 50, top: true }; });
  BOT.forEach((n, i) => { PIN[n] = { x: i < 7 ? 262 + i * 22 : 282 + i * 22, y: 420, top: false }; });
  const PINTEXT = (n) => {
    if (n === "GND_T" || n === "GND1" || n === "GND2") return "GND";
    if (n === "3V3") return "3.3V";
    if (n === "D1") return "TX→1";
    if (n === "D0") return "RX←0";
    if (n[0] === "D") return (PWM[n] ? "~" : "") + n.slice(1);
    return n;
  };
  const PINNAME = (n) => {
    if (n.startsWith("GND")) return "GND";
    if (n === "3V3") return "3.3V";
    if (n[0] === "D") return "pin " + n.slice(1);
    return n;
  };

  const HOTSPOTS = [
    ["usb", 8, 66, 102, 88, "USB port", "Plug the USB cable in here. It brings power from your computer AND carries your code to the UNO."],
    ["jack", 8, 316, 108, 94, "Power jack", "A round plug for the 9V battery or the 9V adapter, so the UNO can run without a computer. Use 6 to 12 volts."],
    ["reset", 120, 40, 42, 42, "Reset button", "Press it to restart your program from the beginning. Your code stays saved on the UNO."],
    ["topleft", 208, 34, 92, 66, "SCL, SDA, AREF and GND", "SDA and SCL are a second set of I2C pins (the same as A4 and A5). GND is ground. AREF is for experts, you can ignore it."],
    ["digital", 296, 34, 316, 66, "Digital pins 2 to 13", "Digital pins are either ON (HIGH, 5 volts) or OFF (LOW, 0 volts). Use them to turn on LEDs or read buttons. Pins with a ~ (3, 5, 6, 9, 10, 11) can also fake 'in-between' power with PWM, for dimming lights and setting motor speed."],
    ["txrx", 600, 34, 52, 66, "Pins 0 and 1 (RX and TX)", "The UNO uses these two pins to talk to your computer over USB. Leave them empty while you upload code."],
    ["leds", 276, 98, 62, 74, "L, TX and RX lights", "The L light is connected to pin 13, perfect for testing. TX and RX flash when the UNO sends or receives messages, like during an upload."],
    ["crystal", 226, 176, 64, 30, "Crystal (16 MHz)", "The UNO's heartbeat. It ticks 16 million times a second so the UNO knows how fast to run."],
    ["onled", 580, 168, 48, 34, "ON light", "This green light glows whenever the UNO has power."],
    ["chip", 326, 262, 282, 84, "Main chip (ATmega328P)", "The brain! This microcontroller stores your program and runs it. It's a whole tiny computer in one chip."],
    ["icsp", 606, 224, 48, 70, "ICSP pins", "Special pins for loading programs a different way. You won't need them for these projects."],
    ["regulator", 118, 286, 54, 50, "Voltage regulator", "Turns the power from the jack into a steady 5 volts so the chip stays safe."],
    ["power", 228, 360, 186, 76, "Power pins", "5V and 3.3V give power to your parts. GND (ground) is where electricity goes back to finish the loop. VIN is the power from the jack. RESET does the same as the reset button."],
    ["analog", 424, 360, 140, 76, "Analog pins A0 to A5", "Analog pins can read in-between values from 0 to 1023, perfect for knobs, light sensors and joysticks. A4 and A5 are also the I2C pins SDA and SCL."],
  ];

  function boardSVG(opts) {
    opts = opts || {};
    const lit = opts.lit || {};
    let s = `<svg class="board-svg" viewBox="0 0 680 460" role="img" aria-label="${esc(opts.label || "Drawing of the ELEGOO UNO R3 board")}">`;
    // board
    s += `<rect x="34" y="20" width="630" height="426" rx="22" fill="#0f7c86" stroke="#0a5960" stroke-width="4"/>`;
    [[60, 44], [640, 44], [640, 422], [196, 422]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="9" fill="#eceff1" stroke="#0a5960" stroke-width="2"/>`; });
    // usb + jack
    s += `<rect x="8" y="70" width="98" height="80" rx="6" fill="#c9cfd4" stroke="#7d868c" stroke-width="3"/><rect x="22" y="88" width="64" height="44" rx="4" fill="#9aa3a9"/>`;
    s += `<rect x="8" y="320" width="104" height="86" rx="8" fill="#2b2f34"/><circle cx="56" cy="363" r="20" fill="#14171a"/><circle cx="56" cy="363" r="6" fill="#9aa3a9"/>`;
    // reset
    s += `<rect x="124" y="44" width="34" height="34" rx="6" fill="#d7dcdf"/><circle cx="141" cy="61" r="11" fill="#e0403a"/>`;
    // regulator + capacitors
    s += `<rect x="124" y="292" width="42" height="38" rx="3" fill="#2b2f34"/><rect x="132" y="282" width="26" height="12" fill="#9aa3a9"/>`;
    s += `<circle cx="168" cy="250" r="16" fill="#c9cfd4" stroke="#7d868c" stroke-width="2"/><circle cx="206" cy="250" r="16" fill="#c9cfd4" stroke="#7d868c" stroke-width="2"/>`;
    // crystal
    s += `<rect x="230" y="180" width="56" height="22" rx="11" fill="#c9cfd4" stroke="#7d868c" stroke-width="2"/>`;
    // leds
    s += `<rect x="282" y="104" width="16" height="10" rx="2" fill="#f2c230"/><text x="304" y="113" class="pinlabel">L</text>`;
    s += `<rect x="282" y="128" width="16" height="10" rx="2" fill="#f2c230"/><text x="304" y="137" class="pinlabel">TX</text>`;
    s += `<rect x="282" y="152" width="16" height="10" rx="2" fill="#f2c230"/><text x="304" y="161" class="pinlabel">RX</text>`;
    s += `<rect x="588" y="180" width="16" height="10" rx="2" fill="#56e07f"/><text x="608" y="189" class="pinlabel">ON</text>`;
    // icsp
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) s += `<rect x="${614 + c * 16}" y="${232 + r * 18}" width="12" height="12" fill="#1b1e22"/><rect x="${617 + c * 16}" y="${235 + r * 18}" width="6" height="6" fill="#c7b067"/>`;
    // chip
    s += `<rect x="330" y="270" width="274" height="66" rx="5" fill="#1f2328"/>`;
    for (let i = 0; i < 14; i++) { s += `<rect x="${340 + i * 18.6}" y="262" width="8" height="8" fill="#b8bec3"/><rect x="${340 + i * 18.6}" y="336" width="8" height="8" fill="#b8bec3"/>`; }
    s += `<circle cx="346" cy="303" r="6" fill="#2d3238"/><text x="467" y="308" text-anchor="middle" style="font:600 15px var(--body);fill:#8d969c">ATmega328P</text>`;
    // logo
    s += `<text x="470" y="206" text-anchor="middle" style="font:700 46px var(--head);fill:#ffffff;letter-spacing:2px">UNO</text>`;
    s += `<text x="470" y="234" text-anchor="middle" style="font:600 15px var(--head);fill:#bfe6e8">ELEGOO  R3</text>`;
    // headers
    s += `<rect x="208" y="38" width="226" height="24" rx="3" fill="#1b1e22"/><rect x="442" y="38" width="182" height="24" rx="3" fill="#1b1e22"/>`;
    s += `<rect x="226" y="408" width="182" height="24" rx="3" fill="#1b1e22"/><rect x="430" y="408" width="138" height="24" rx="3" fill="#1b1e22"/>`;
    s += `<text x="530" y="106" text-anchor="middle" style="font:600 10px var(--body);fill:#bfe6e8">DIGITAL (PWM ~)</text>`;
    s += `<text x="499" y="360" text-anchor="middle" style="font:600 10px var(--body);fill:#bfe6e8">ANALOG IN</text>`;
    s += `<text x="318" y="360" text-anchor="middle" style="font:600 10px var(--body);fill:#bfe6e8">POWER</text>`;
    // pins
    s += `<rect x="234" y="414" width="12" height="12" fill="#000"/><rect x="237" y="417" width="6" height="6" fill="#55595e"/>`;
    Object.entries(PIN).forEach(([n, p]) => {
      s += `<rect x="${p.x - 6}" y="${p.y - 6}" width="12" height="12" fill="#000"/><rect x="${p.x - 3}" y="${p.y - 3}" width="6" height="6" fill="#55595e"/>`;
      const t = PINTEXT(n);
      if (p.top) s += `<text class="pinlabel" transform="translate(${p.x + 3.5},68) rotate(90)">${esc(t)}</text>`;
      else s += `<text class="pinlabel" transform="translate(${p.x + 3.5},402) rotate(-90)">${esc(t)}</text>`;
    });
    // highlighted pins (lesson mode)
    Object.entries(lit).forEach(([n, color]) => {
      const p = PIN[n]; if (!p) return;
      const c = (WIRE[color] || WIRE.yellow)[0];
      s += `<circle cx="${p.x}" cy="${p.y}" r="11" fill="${c}" stroke="#fff" stroke-width="3"/>`;
      s += `<circle cx="${p.x}" cy="${p.y}" r="15" fill="none" stroke="${c}" stroke-width="2" opacity=".6"/>`;
    });
    // hotspots (explore mode)
    if (opts.explore) {
      HOTSPOTS.forEach(([id, x, y, w, h, title]) => {
        s += `<rect class="hot" data-hot="${id}" x="${x}" y="${y}" width="${w}" height="${h}" tabindex="0" role="button" aria-label="${esc(title)}"><title>${esc(title)}</title></rect>`;
      });
    }
    return s + "</svg>";
  }

  function wireExplorer(root, bubble) {
    const show = (id) => {
      const h = HOTSPOTS.find((x) => x[0] === id); if (!h) return;
      $$(".hot", root).forEach((el) => el.classList.toggle("on", el.dataset.hot === id));
      bubble.innerHTML = `<h3>${esc(h[5])}</h3><p>${esc(h[6])}</p>`;
    };
    $$(".hot", root).forEach((el) => {
      el.addEventListener("click", () => show(el.dataset.hot));
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(el.dataset.hot); } });
    });
  }

  /* ---------- code: highlight, copy, download ---------- */
  const KW = new Set("void int long float double char byte bool boolean const unsigned static if else for while do return switch case break default true false HIGH LOW INPUT OUTPUT INPUT_PULLUP LED_BUILTIN String LSBFIRST MSBFIRST HEX DEC".split(" "));
  function highlight(code) {
    const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*#[^\n]*)|(\b0x[0-9A-Fa-f]+\b|\bB[01]{8}\b|\b\d+(?:\.\d+)?(?:UL|ul|L)?\b)|([A-Za-z_]\w*)(?=\s*\()|([A-Za-z_]\w*)/gm;
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const [t] = m;
      if (m[1]) out += `<span class="tk-c">${esc(t)}</span>`;
      else if (m[2]) out += `<span class="tk-s">${esc(t)}</span>`;
      else if (m[3]) out += `<span class="tk-p">${esc(t)}</span>`;
      else if (m[4]) out += `<span class="tk-n">${esc(t)}</span>`;
      else if (m[5]) out += KW.has(t) ? `<span class="tk-k">${esc(t)}</span>` : `<span class="tk-f">${esc(t)}</span>`;
      else out += KW.has(t) ? `<span class="tk-k">${esc(t)}</span>` : esc(t);
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      ta.remove(); return ok;
    }
  }
  function codeBox(code, fname) {
    const id = "c" + Math.random().toString(36).slice(2, 8);
    setTimeout(() => {
      const box = document.getElementById(id); if (!box) return;
      $(".copybtn", box).addEventListener("click", async (e) => {
        const b = e.currentTarget; const ok = await copyText(code);
        b.textContent = ok ? "Copied! Now paste it in Arduino" : "Select the code and press Ctrl+C";
        b.classList.toggle("ok", ok);
        setTimeout(() => { b.textContent = "Copy code"; b.classList.remove("ok"); }, 2600);
      });
      $(".dlbtn", box).addEventListener("click", () => {
        const blob = new Blob([code], { type: "text/plain" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fname;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      });
    });
    return `<div class="codebox" id="${id}"><div class="codebar"><span class="fname">${esc(fname)}</span>
      <button class="btn small copybtn" type="button">Copy code</button>
      <button class="btn small ghost dlbtn" type="button">Download .ino</button></div>
      <pre class="code" tabindex="0"><code>${highlight(code)}</code></pre></div>`;
  }

  /* ---------- small builders ---------- */
  function quizHTML(q, name) {
    return `<form class="quiz" data-answer="${q.answer}"><fieldset><legend>${esc(q.q)}</legend>
      ${q.options.map((o, i) => `<label><input type="radio" name="${name}" value="${i}"> ${esc(o)}</label>`).join("")}
      </fieldset><button class="btn small" type="submit">Check my answer</button>
      <p class="result" aria-live="polite"></p><p class="why muted" hidden>${esc(q.why)}</p></form>`;
  }
  function wireQuizzes(root) {
    $$(".quiz", root).forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      const pick = $("input:checked", f); const r = $(".result", f);
      if (!pick) { r.textContent = "Pick an answer first."; r.className = "result bad"; return; }
      const good = +pick.value === +f.dataset.answer;
      r.textContent = good ? "Yes! That's right." : "Not quite. Try another one!";
      r.className = "result " + (good ? "good" : "bad");
      $(".why", f).hidden = !good;
    }));
  }
  function checklist(items, key) {
    const saved = store.checks[key] || {};
    return `<ul class="checklist">${items.map((t, i) => `<li><label><input type="checkbox" data-ck="${key}" data-i="${i}" ${saved[i] ? "checked" : ""}><span>${t}</span></label></li>`).join("")}</ul>`;
  }
  function wireChecks(root) {
    $$("input[data-ck]", root).forEach((c) => c.addEventListener("change", () => {
      const k = c.dataset.ck; store.checks[k] = store.checks[k] || {}; store.checks[k][c.dataset.i] = c.checked; save();
    }));
  }
  const partLine = ([id, qty]) => {
    const p = PART[id]; if (!p) return esc(id);
    const q = typeof qty === "number" ? (qty > 1 ? `${qty} × ` : "") : "";
    const extra = typeof qty === "string" ? ` <span class="muted">(${esc(qty)})</span>` : "";
    return `${p.icon} ${q}<a href="#/parts/${p.id}">${esc(p.name)}</a>${extra}`;
  };

  /* ---------- pages ---------- */
  function pageHome() {
    const done = D.lessons.filter((l) => store.done[l.id]).length;
    const next = D.lessons.find((l) => !store.done[l.id]);
    return `
    <section class="hero">
      <div>
        <h1>Build cool things with your UNO</h1>
        <p class="lead">Learn electronics and coding with your ELEGOO UNO R3 kit, one project at a time. Every project shows the parts, the wires, and the code. Click to copy it, then upload!</p>
        <div class="row"><a class="btn" href="#/start">Start here</a><a class="btn ghost" href="#/projects">See all ${D.lessons.length} projects</a></div>
      </div>
      <div class="boardwrap" id="homeboard">${boardSVG({ explore: true })}
        <div class="bubble" aria-live="polite"><h3>Tap any part of the board</h3><p>Find out what the USB port, the pins, the chip and the little lights do.</p></div>
      </div>
    </section>
    <h2 style="margin-top:34px">Your path</h2>
    <div class="path">
      <a href="#/start"><h3>Get set up</h3><p>Install Arduino, upload your first program, and learn the breadboard.</p></a>
      <a href="#/parts"><h3>Meet the parts</h3><p>What every piece in your kit is and how it works.</p></a>
      <a href="#/projects"><h3>Build projects</h3><p>${D.lessons.length} projects, from one blinking light to a remote-control motor.</p></a>
    </div>
    <div class="panel" style="margin-top:22px">
      <h2>Your progress</h2>
      <p>${done} of ${D.lessons.length} projects finished.${cloud.on ? (cloud.user ? " Saved to your Google account, so it shows up on every device." : " Sign in with Google (top of the page) to keep your progress on every device.") : ""}</p>
      <div class="meter" aria-hidden="true"><span style="width:${(done / D.lessons.length) * 100}%"></span></div>
      ${next ? `<p style="margin-top:14px">Next up: <a href="#/p/${next.id}">${next.icon} ${next.id} ${esc(next.title)}</a></p>` : `<p style="margin-top:14px">🏆 You finished every project! Time to invent your own.</p>`}
    </div>`;
  }

  function pageBoard() {
    return `
    <h1>Meet the UNO board</h1>
    <p class="lead">The UNO is a tiny computer that can sense the world and control things. Tap each part of the drawing to learn what it does.</p>
    <div class="panel" id="bigboard">${boardSVG({ explore: true })}
      <div class="bubble" aria-live="polite"><h3>Tap any part of the board</h3><p>Try the USB port first. It's on the left.</p></div>
    </div>
    <div class="panel">
      <h2>How every project works</h2>
      <div class="flow">
        <div><b>Input</b>Something the UNO senses: a button press, light, sound, a remote control.</div>
        <div class="arrow" aria-hidden="true">➜</div>
        <div><b>Brain</b>Your code decides what to do.</div>
        <div class="arrow" aria-hidden="true">➜</div>
        <div><b>Output</b>Something the UNO does: light an LED, beep, spin a motor, show words.</div>
      </div>
    </div>
    <div class="panel narrow">
      <h2>The kinds of pins</h2>
      <ul class="legend" style="grid-template-columns:1fr">
        <li><span class="dot" style="background:var(--red)"></span><span><b>5V and 3.3V:</b> power for your parts. Most parts use 5V. A few, like the RFID reader, need 3.3V.</span></li>
        <li><span class="dot" style="background:var(--black)"></span><span><b>GND (ground):</b> where electricity goes back to. Every circuit needs a wire to GND to finish the loop.</span></li>
        <li><span class="dot" style="background:var(--yellow)"></span><span><b>Digital pins 0 to 13:</b> ON or OFF. Pins with ~ can also dim lights and set motor speeds (that's called PWM).</span></li>
        <li><span class="dot" style="background:var(--green)"></span><span><b>Analog pins A0 to A5:</b> read in-between values from 0 to 1023, like how far a knob is turned.</span></li>
      </ul>
    </div>
    <div class="panel narrow">
      <h2>A bit of history</h2>
      <p>Arduino was invented in 2005 at a design school in Ivrea, a town in northern Italy, so that students and artists could build electronics without being engineers. It's named after a café in Ivrea where the inventors met, and the café was named after a king of Italy from long ago. Today millions of people around the world build with Arduino boards, and your ELEGOO UNO works just like the original.</p>
    </div>
    <div class="panel narrow">
      <h2>Quick quiz</h2>
      ${quizHTML({ q: "Which pins can dim an LED?", options: ["Pins with a ~ next to the number", "Only pin 13", "The analog pins"], answer: 0, why: "Pins 3, 5, 6, 9, 10 and 11 have a ~ and can do PWM." }, "bq1")}
      ${quizHTML({ q: "What do you plug in to send your code to the UNO?", options: ["The 9V battery", "The USB cable", "A jumper wire"], answer: 1, why: "The USB cable carries code AND power from your computer." }, "bq2")}
      ${quizHTML({ q: "What's the highest number analogRead can give?", options: ["255", "1023", "13"], answer: 1, why: "Analog pins read from 0 to 1023." }, "bq3")}
    </div>`;
  }

  const BLINK = `// Blink: make the little "L" light on the UNO flash
// This is your very first program!

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);   // the L light is an output
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // light on
  delay(500);                       // wait half a second
  digitalWrite(LED_BUILTIN, LOW);   // light off
  delay(500);                       // wait half a second
}
`;

  function pageStart() {
    const libs = Object.entries(D.libs).map(([k, l]) => {
      const users = D.lessons.filter((x) => (x.libs || []).includes(k)).map((x) => `<a href="#/p/${x.id}">${x.id}</a>`).join(", ");
      return `<tr><td><b>${esc(l.name)}</b></td><td>${esc(l.by)}</td><td>${users}</td></tr>`;
    }).join("");
    return `
    <h1>Start here</h1>
    <p class="lead">Do these steps once, in order. Then you're ready for any project.</p>
    <div class="panel narrow">
      <h2>Get set up</h2>
      <ol class="numsteps">
        <li><h3>Get the Arduino app</h3>
          <p>Ask a grown-up to download and install the free <b>Arduino IDE</b> from <a href="https://www.arduino.cc/en/software" target="_blank" rel="noopener">arduino.cc/en/software</a>. "IDE" just means the app where you write code.</p></li>
        <li><h3>Plug in your UNO</h3>
          <p>Connect the UNO to the computer with the USB cable. The green <b>ON</b> light turns on.</p></li>
        <li><h3>Pick your board</h3>
          <p>In the Arduino app, click the board menu at the top (next to the ✓ and ➜ buttons) and choose <b>Arduino Uno</b> on the COM port that appeared. Or use <b>Tools → Board → Arduino AVR Boards → Arduino Uno</b> and <b>Tools → Port</b>.</p>
          <p class="muted">No port shows up? Some ELEGOO boards need a USB driver called <b>CH340</b>. A grown-up can install it from <a href="https://www.wch-ic.com/downloads/CH341SER_EXE.html" target="_blank" rel="noopener">the chip maker's download page</a>, then unplug and replug the UNO.</p></li>
        <li><h3>Upload your first program</h3>
          <p>Click <b>Copy code</b>, then in Arduino click inside the white code area, press <b>Ctrl+A</b> (select everything), and press <b>Ctrl+V</b> (paste). Click the <b>✓ Verify</b> button to check it, then the <b>➜ Upload</b> button.</p>
          ${codeBox(BLINK, "Blink.ino")}
          <p style="margin-top:12px">When it says <b>Done uploading</b>, the little <b>L</b> light on the UNO blinks. You're a programmer now! 🎉</p></li>
        <li><h3>Learn the Serial Monitor</h3>
          <p>Lots of projects print messages. Click the 🔍 magnifying glass in the top-right of Arduino (or <b>Tools → Serial Monitor</b>). At the bottom, set the speed to <b>9600 baud</b>, the same speed as the code.</p></li>
      </ol>
    </div>

    <div class="panel narrow" id="libraries">
      <h2>Installing a library</h2>
      <p>A library is ready-made code that helps with one kind of part. A few projects need one. You only install each library once.</p>
      <ol class="numsteps">
        <li>Click the <b>Library Manager</b> button on the left side of Arduino (it looks like books 📚). Or use <b>Sketch → Include Library → Manage Libraries</b>.</li>
        <li>Type the library's name in the search box.</li>
        <li>Find the one by the right author and click <b>Install</b>. If it asks about extra libraries, click <b>Install all</b>.</li>
      </ol>
      <table class="restable"><thead><tr><th>Library</th><th>Made by</th><th>Used in</th></tr></thead><tbody>${libs}</tbody></table>
      <p class="muted" style="margin-top:10px">Servo, Stepper, LiquidCrystal, Wire and SPI come with Arduino already. You don't need to install those.</p>
    </div>

    <div class="panel">
      <h2>The breadboard</h2>
      <p class="narrow">Click any hole to see which other holes are connected to it underneath. Parts that share a connected group are joined together.</p>
      <div class="bb-wrap">${breadboardSVG()}</div>
      <p class="bubble" id="bbinfo" aria-live="polite">Click a hole to start.</p>
    </div>

    <div class="panel narrow">
      <h2>Resistor color helper</h2>
      <p>Resistors are labeled with colored stripes. Your kit's resistors also come in a labeled card, so check that first! These are the three you'll use most:</p>
      <div class="resbar" role="group" aria-label="Choose a resistor">
        <button class="btn small" data-res="220">220Ω</button><button class="btn small ghost" data-res="1k">1kΩ</button><button class="btn small ghost" data-res="10k">10kΩ</button>
      </div>
      <div id="resview"></div>
    </div>

    <div class="panel">
      <h2>Golden rules</h2>
      <ul class="rules">
        <li><b>Unplug first</b>Unplug the USB cable before adding or moving wires.</li>
        <li><b>Never 5V straight to GND</b>A wire from 5V right into GND is a short circuit. It can damage your UNO.</li>
        <li><b>Every LED gets a resistor</b>Without one, an LED can burn out in a second.</li>
        <li><b>Check it twice</b>Compare every wire to the project's steps before you plug in.</li>
        <li><b>Motors use the power module</b>Motors need more power than the UNO's pins can give.</li>
        <li><b>Hot or smelly? Unplug!</b>If anything gets hot or smells funny, unplug right away and tell a grown-up.</li>
        <li><b>Water stays away</b>Only the water sensor's stripes touch water. Never the UNO.</li>
        <li><b>Wall plugs with a grown-up</b>Ask a grown-up before using the 9V adapter.</li>
      </ul>
    </div>
    <div class="row"><a class="btn" href="#/p/2.1">Start project 2.1 ➜</a><a class="btn ghost" href="#/board">Meet the UNO board</a></div>`;
  }

  /* interactive breadboard: 30 columns, rows a-e and f-j, plus 2 rails top and bottom */
  function breadboardSVG() {
    const cols = 30, gx = 20, x0 = 46;
    const ys = { tp: 30, tn: 48, a: 92, b: 110, c: 128, d: 146, e: 164, f: 206, g: 224, h: 242, i: 260, j: 278, bp: 322, bn: 340 };
    let s = `<svg class="bb-svg" viewBox="0 0 680 370" role="img" aria-label="Interactive breadboard">`;
    s += `<rect x="6" y="6" width="668" height="358" rx="14" fill="#f7f8f9" stroke="#c9cfd4" stroke-width="2"/>`;
    s += `<rect x="30" y="180" width="620" height="14" rx="4" fill="#dfe3e6"/>`;
    s += `<line x1="40" y1="20" x2="640" y2="20" stroke="#e0403a" stroke-width="2"/><line x1="40" y1="58" x2="640" y2="58" stroke="#2f6fdb" stroke-width="2"/>`;
    s += `<line x1="40" y1="312" x2="640" y2="312" stroke="#e0403a" stroke-width="2"/><line x1="40" y1="350" x2="640" y2="350" stroke="#2f6fdb" stroke-width="2"/>`;
    s += `<text x="16" y="34" style="font:700 15px var(--head);fill:#e0403a">+</text><text x="18" y="52" style="font:700 15px var(--head);fill:#2f6fdb">−</text>`;
    s += `<text x="16" y="326" style="font:700 15px var(--head);fill:#e0403a">+</text><text x="18" y="344" style="font:700 15px var(--head);fill:#2f6fdb">−</text>`;
    ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"].forEach((r) => { s += `<text x="22" y="${ys[r] + 4}" style="font:600 11px var(--body);fill:#7d868c">${r}</text>`; });
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * gx;
      if (c % 5 === 0) s += `<text x="${x}" y="80" text-anchor="middle" style="font:600 10px var(--body);fill:#7d868c">${c + 1}</text>`;
      ["a", "b", "c", "d", "e"].forEach((r) => { s += `<circle class="h" r="5" cx="${x}" cy="${ys[r]}" data-g="T${c}"/>`; });
      ["f", "g", "h", "i", "j"].forEach((r) => { s += `<circle class="h" r="5" cx="${x}" cy="${ys[r]}" data-g="B${c}"/>`; });
      if (c % 6 !== 5) ["tp", "tn", "bp", "bn"].forEach((r) => { s += `<circle class="h" r="5" cx="${x}" cy="${ys[r]}" data-g="${r}"/>`; });
    }
    return s + "</svg>";
  }
  function wireBreadboard(root) {
    const info = $("#bbinfo", root);
    const words = { tp: "This is the top + rail (red line). Every hole along the whole line is connected. We put 5V here.", tn: "This is the top − rail (blue line). Every hole along it is connected. We put GND here.", bp: "This is the bottom + rail. All connected along the line, but NOT connected to the top rails.", bn: "This is the bottom − rail. All connected along the line." };
    $$("circle.h", root).forEach((h) => h.addEventListener("click", () => {
      const g = h.dataset.g;
      $$("circle.h", root).forEach((x) => x.classList.toggle("lit", x.dataset.g === g));
      if (words[g]) info.textContent = words[g];
      else info.textContent = `These 5 holes in column ${+g.slice(1) + 1} (${g[0] === "T" ? "rows a to e" : "rows f to j"}) are connected. The middle gap splits the top half from the bottom half.`;
    }));
  }
  const RES = {
    "220": { four: ["red", "red", "brown", "gold"], five: ["red", "red", "black", "black", "brown"], use: "Protects LEDs. You'll use this one the most." },
    "1k": { four: ["brown", "black", "red", "gold"], five: ["brown", "black", "black", "brown", "brown"], use: "Used with the light sensor (3.3) and to dim an LED (2.1)." },
    "10k": { four: ["brown", "black", "orange", "gold"], five: ["brown", "black", "black", "red", "brown"], use: "Used with the thermistor (3.1)." },
  };
  const BAND = { black: "#1b1b1b", brown: "#7a4a22", red: "#d62b2b", orange: "#f08a24", yellow: "#f2c230", green: "#2fa35a", blue: "#2f6fdb", gold: "#c9a43a" };
  function resistorSVG(bands, body) {
    let s = `<svg viewBox="0 0 300 70" width="300" height="70" aria-hidden="true"><line x1="0" y1="35" x2="300" y2="35" stroke="#9aa3a9" stroke-width="5"/>`;
    s += `<rect x="60" y="14" width="180" height="42" rx="18" fill="${body}" stroke="#00000033"/>`;
    const n = bands.length, step = 150 / (n + (n === 4 ? 1 : 0));
    bands.forEach((b, i) => { const x = 80 + i * step + (n === 4 && i === 3 ? step : 0); s += `<rect x="${x}" y="14" width="13" height="42" fill="${BAND[b]}"/>`; });
    return s + "</svg>";
  }
  function showRes(root, k) {
    const r = RES[k];
    $$("[data-res]", root).forEach((b) => b.classList.toggle("ghost", b.dataset.res !== k));
    $("#resview", root).innerHTML = `<p><b>${k === "220" ? "220" : k}Ω</b>: ${esc(r.use)}</p>
      <table class="restable"><tr><td>${resistorSVG(r.five, "#7fb0e6")}</td><td><b>5 stripes</b> (blue resistors):<br>${r.five.join(", ")}</td></tr>
      <tr><td>${resistorSVG(r.four, "#e6d3b0")}</td><td><b>4 stripes</b> (tan resistors):<br>${r.four.join(", ")}</td></tr></table>
      <p class="muted">Read from the end that does NOT have the gold or wider-spaced stripe.</p>`;
  }

  function pageParts(filter) {
    const cats = D.cats.filter(([c]) => D.parts.some((p) => p.cat === c));
    const f = filter || "all";
    return `
    <h1>Parts box</h1>
    <p class="lead">Everything in your kit. Tap a part to learn what it is and which projects use it.</p>
    <div class="filters" role="group" aria-label="Show parts by type">
      <button data-f="all" aria-pressed="${f === "all"}">Everything</button>
      ${cats.map(([c, n]) => `<button data-f="${c}" aria-pressed="${f === c}">${esc(n)}</button>`).join("")}
    </div>
    <div class="partgrid">
      ${D.parts.filter((p) => f === "all" || p.cat === f).map((p) => `<a class="partcard" href="#/parts/${p.id}"><span class="ic" aria-hidden="true">${p.icon}</span><span><span class="nm">${esc(p.name)}</span><br><span class="q">${p.qty === 0 ? "Not in the kit" : p.qty > 1 ? "You have " + p.qty : "You have 1"}</span></span></a>`).join("")}
    </div>`;
  }
  function pagePart(id) {
    const p = PART[id]; if (!p) return pageParts();
    const used = D.lessons.filter((l) => l.parts.some(([pid]) => pid === id));
    return `
    <p><a href="#/parts">← All parts</a></p>
    <div class="panel">
      <div class="partdetail">
        <div class="big" aria-hidden="true">${p.icon}</div>
        <div>
          <h1>${esc(p.name)}</h1>
          <p class="muted">${p.qty === 0 ? "Not in the kit. Borrow one or ask a grown-up to get one." : "In your kit: " + p.qty}</p>
          <p class="lead">${esc(p.what)}</p>
          <div class="facts">
            <div><h3>How it works</h3><p>${esc(p.how)}</p></div>
            <div><h3>Fun fact</h3><p>${esc(p.fact)}</p></div>
            <div><h3>Tip</h3><p>${esc(p.tip)}</p></div>
            <div><h3>Used in</h3><p>${used.length ? used.map((l) => `<a href="#/p/${l.id}">${l.icon} ${l.id} ${esc(l.title)}</a>`).join("<br>") : "Not used in these projects. Save it for your own inventions!"}</p></div>
          </div>
        </div>
      </div>
    </div>`;
  }

  const LEVELS = ["", "Level 1: lights, buttons and sounds", "Level 2: sensors", "Level 3: motors, chips and screens", "Level 4: bigger builds (part 3)", "Level 5: detective skills (figure it out yourself)"];
  function pageProjects() {
    const done = D.lessons.filter((l) => store.done[l.id]).length;
    let s = `<h1>Projects</h1><p class="lead">Go in order if you can. Each project teaches something the next one uses. You've finished ${done} of ${D.lessons.length}.</p>
      <div class="meter" aria-hidden="true"><span style="width:${(done / D.lessons.length) * 100}%"></span></div>`;
    [1, 2, 3, 4, 5].forEach((lv) => {
      const ls = D.lessons.filter((l) => l.level === lv);
      s += `<section class="chapter"><h2>${LEVELS[lv]}</h2><div class="cards">` + ls.map((l) => `
        <a class="pcard ${store.done[l.id] ? "is-done" : ""}" href="#/p/${l.id}">
          <span class="ic" aria-hidden="true">${l.icon}</span>
          <span><span class="num">${l.id}</span>${store.done[l.id] ? ` <span class="badge-done">✓ done</span>` : ""}<h3>${esc(l.title)}</h3></span>
          <span class="meta">${esc(l.time)}${(l.libs || []).length ? " · needs a library" : ""}</span>
        </a>`).join("") + `</div></section>`;
    });
    return s;
  }

  function pageLesson(id) {
    const l = LESSON[id]; if (!l) return pageProjects();
    const i = D.lessons.indexOf(l), prev = D.lessons[i - 1], next = D.lessons[i + 1];
    // pins to light up on the board, and what they connect to
    const lit = {}, legend = [];
    l.steps.forEach((st) => {
      [st.pin, st.pin2].forEach((p, k) => {
        if (!p || lit[p]) return;
        const color = k === 1 ? "black" : st.color;
        lit[p] = color;
        const to = k === 1 ? "breadboard − rail" : st.text.replace(/^UNO [^→]*→\s*/, "").replace(/^(.*?)→\s*UNO.*$/, "$1").split(". ")[0].replace(/\.$/, "").trim();
        legend.push(`<li><span class="dot" style="background:${WIRE[color][0]}"></span><span><b>${PINNAME(p)}</b> → ${esc(to)}</span></li>`);
      });
    });
    const parts = l.parts.map(partLine);
    const libBox = (l.libs || []).map((k) => {
      const L = D.libs[k];
      return `<div class="note lib"><h3>📚 Install the ${esc(L.name)} library first</h3>
        <ol><li>In Arduino, click the Library Manager (📚) on the left.</li><li>Search for <b>${esc(L.name)}</b>.</li><li>Find the one by <b>${esc(L.by)}</b> and click <b>Install</b>.</li>${L.extra ? `<li>${esc(L.extra)}</li>` : ""}</ol>
        <p class="muted" style="margin:.4em 0 0">You only do this once. <a href="#/start">How libraries work</a></p></div>`;
    }).join("");
    const steps = l.steps.map((st, k) => {
      const ck = (store.checks["w" + id] || {})[k];
      const cid = `st-${id.replace(".", "-")}-${k}`;
      const wc = st.kind === "wire" ? WIRE[st.color] : null;
      const label = wc ? `<span class="colorname">${wc[1]} wire:</span> ` : "";
      return `<li><input type="checkbox" id="${cid}" data-ck="w${id}" data-i="${k}" ${ck ? "checked" : ""}>
        <label for="${cid}"><span class="wire ${wc ? "" : "place"}" style="--wc:${wc ? wc[0] : "transparent"}"></span><span class="txt">${label}${esc(st.text)}</span></label></li>`;
    }).join("");
    const fname = "Project_" + l.id.replace(".", "_") + ".ino";
    return `
    <p><a href="#/projects">← All projects</a></p>
    <div class="panel">
      <div class="lesson-head">
        <div class="lesson-icon" aria-hidden="true">${l.icon}</div>
        <div><div class="lesson-num">Project ${l.id}</div><h1 style="margin-bottom:.2em">${esc(l.title)}</h1>
          <p class="lead" style="margin:0">${esc(l.blurb)}</p>
          <div class="chips"><span class="chip">⏱ ${esc(l.time)}</span>${l.serial ? `<span class="chip">🔍 uses the Serial Monitor</span>` : ""}${(l.libs || []).length ? `<span class="chip">📚 needs a library</span>` : ""}${store.done[l.id] ? `<span class="chip" style="background:#e7f6ec">✓ finished</span>` : ""}</div>
        </div>
      </div>
    </div>
    <div class="lesson-grid">
      <nav class="toc" aria-label="On this page">
        <a href="#parts-${l.id}">🧺 Parts</a><a href="#wire-${l.id}">🔌 Wiring</a>${l.pinguide ? `<a href="#pins-${l.id}">📌 Which pin?</a>` : ""}<a href="#code-${l.id}">💻 Code</a><a href="#test-${l.id}">👀 Test it</a><a href="#more-${l.id}">🚀 Try this</a><a href="#quiz-${l.id}">❓ Quiz</a>
      </nav>
      <div>
        <div class="panel"><h2>You'll learn</h2><ul>${l.learn.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="panel" id="parts-${l.id}"><h2>Gather your parts</h2><p class="muted">Tick each one as you find it.</p>${checklist(parts, "p" + l.id)}</div>
        <div class="panel" id="wire-${l.id}">
          <h2>Wire it up</h2>
          ${l.intro ? `<div class="note info">${esc(l.intro)}</div>` : ""}
          ${l.safety ? `<div class="note warn"><b>⚠️ Be safe:</b> ${esc(l.safety)}</div>` : ""}
          <div class="note warn"><b>Unplug the USB cable</b> while you build. Plug it back in when every step is ticked.</div>
          ${Object.keys(lit).length ? `<div class="wiremap">${boardSVG({ lit, label: "UNO board with the pins for this project lit up" })}</div><ul class="legend">${legend.join("")}</ul><h3 style="margin-top:20px">Step by step</h3>` : ""}
          <p class="muted">Tap a step when it's done. The colored bar shows which wire color to use.</p>
          <ol class="steps">${steps}</ol>
        </div>
        ${l.pinguide ? (() => { const g = l.pinguide; return `<div class="panel" id="pins-${l.id}">
          <h2>${esc(g.title)}</h2><p class="lead">${esc(g.lead)}</p>
          <h3>Ask these questions</h3><ol>${g.ask.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
          <h3 style="margin-top:20px">Words to look for in a datasheet</h3>
          <div class="clues">${g.words.map(([w, m, u]) => `<div class="clue"><b>${esc(w)}</b><span>${esc(m)}</span><span><b>UNO pin:</b> ${esc(u)}</span></div>`).join("")}</div>
          <h3 style="margin-top:20px">Real examples from your kit</h3>
          <div class="clues">${g.examples.map(([part, says, use]) => `<div class="clue"><b>${esc(part)}</b><span><b>Datasheet:</b> ${esc(says)}</span><span><b>So use:</b> ${esc(use)}</span></div>`).join("")}</div>
        </div>`; })() : ""}
        <div class="panel" id="code-${l.id}">
          <h2>The code</h2>
          ${libBox}
          ${l.code ? `
            ${l.codenote ? `<div class="note info">${esc(l.codenote)}</div>` : ""}
            <ol class="numsteps"><li>Click <b>Copy code</b>.</li><li>In Arduino, choose <b>File → New Sketch</b>, click in the code area, press <b>Ctrl+A</b> then <b>Ctrl+V</b> to paste.</li><li>Plug in the UNO and click <b>➜ Upload</b>.${l.serial ? ` Then open the <b>Serial Monitor</b> (🔍) and set it to <b>9600 baud</b>.` : ""}</li></ol>
            ${codeBox(l.code, fname)}` : `<p class="lead">${esc(l.nocode)}</p>`}
        </div>
        <div class="panel" id="test-${l.id}">
          <h2>What should happen</h2><p class="lead">${esc(l.expect)}</p>
          ${l.code ? `<h3>How the code works</h3><div class="clues">${l.clues.map(([c, t]) => `<div class="clue"><code>${esc(c)}</code><span>${esc(t)}</span></div>`).join("")}</div>` : `<div class="clues">${l.clues.map(([c, t]) => `<div class="clue"><b>${esc(c)}</b><span>${esc(t)}</span></div>`).join("")}</div>`}
          <h3 style="margin-top:20px">Stuck? Try these fixes</h3><ul>${l.fix.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        </div>
        <div class="panel" id="more-${l.id}"><h2>Try this!</h2><p class="muted">Change the code or circuit and see what happens. You can't break anything by changing numbers.</p><ul>${l.tryit.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="panel" id="quiz-${l.id}"><h2>Quick quiz</h2>${quizHTML(l.quiz, "q" + l.id)}</div>
        <div class="panel tight row" style="justify-content:space-between">
          <button class="btn ${store.done[l.id] ? "done" : ""}" id="donebtn" type="button">${store.done[l.id] ? "✓ Finished! (tap to undo)" : "I finished this project!"}</button>
          <div class="pager">${prev ? `<a class="btn ghost" href="#/p/${prev.id}">← ${prev.id}</a>` : ""}${next ? `<a class="btn" href="#/p/${next.id}">Next: ${next.id} ${esc(next.title)} →</a>` : ""}</div>
        </div>
      </div>
    </div>`;
  }

  /* ---------- router ---------- */
  function render() {
    const h = location.hash.replace(/^#\/?/, "");
    const [a, b] = h.split("/");
    const app = $("#app");
    let html, nav = a || "home";
    if (a === "start") html = pageStart();
    else if (a === "board") html = pageBoard();
    else if (a === "parts" && b) html = pagePart(b);
    else if (a === "parts") html = pageParts(sessionStorageGet("partsFilter"));
    else if (a === "projects") html = pageProjects();
    else if (a === "p" && b) { html = pageLesson(b); nav = "projects"; }
    else { html = pageHome(); nav = "home"; }
    app.innerHTML = html;
    $$(".nav a").forEach((x) => { if (x.dataset.nav === nav) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); });
    window.scrollTo(0, 0);
    // wire up interactive bits
    const hb = $("#homeboard") || $("#bigboard");
    if (hb) wireExplorer(hb, $(".bubble", hb));
    wireQuizzes(app); wireChecks(app);
    if (a === "start") { wireBreadboard(app); showRes(app, "220"); $$("[data-res]", app).forEach((b2) => b2.addEventListener("click", () => showRes(app, b2.dataset.res))); }
    if (a === "parts" && !b) $$(".filters button", app).forEach((x) => x.addEventListener("click", () => { sessionStorageSet("partsFilter", x.dataset.f); render(); }));
    const db = $("#donebtn");
    if (db) db.addEventListener("click", () => {
      store.done[b] = !store.done[b]; save();
      if (store.done[b]) toast("Great job! Project " + b + " finished ⭐");
      const y = window.scrollY; render(); window.scrollTo(0, y);
    });
    // in-page links (toc) without changing the route
    $$('a[href^="#parts-"],a[href^="#wire-"],a[href^="#code-"],a[href^="#test-"],a[href^="#more-"],a[href^="#quiz-"]', app).forEach((x) =>
      x.addEventListener("click", (e) => { e.preventDefault(); const t = document.getElementById(x.getAttribute("href").slice(1)); if (t) t.scrollIntoView(); }));
    const t = $("h1", app); if (t) { t.setAttribute("tabindex", "-1"); }
    document.title = (t ? t.textContent + " · " : "") + "UNO Workshop";
  }
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  window.addEventListener("hashchange", render);
  render();
  startCloud();
  authBox();
})();
