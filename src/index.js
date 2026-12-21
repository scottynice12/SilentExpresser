/**
 * SilentExpresser — Cloudflare Worker Companion
 * Main UI at /, API at /api/*, serial monitor at /serial or /api/serial
 */

const MOODS = {
  happy:    { category: "feel", label: "Happy",    line1: "I feel:", line2: "Happy :)" },
  sad:      { category: "feel", label: "Sad",      line1: "I feel:", line2: "Sad :(" },
  tired:    { category: "feel", label: "Tired",    line1: "I feel:", line2: "Tired" },
  anxious:  { category: "feel", label: "Anxious",  line1: "I feel:", line2: "Anxious" },
  pain:     { category: "need", label: "Pain",     line1: "I need:", line2: "Pain Relief" },
  hungry:   { category: "need", label: "Hungry",   line1: "I need:", line2: "Food" },
  thirsty:  { category: "need", label: "Thirsty",  line1: "I need:", line2: "Water" },
  bathroom: { category: "need", label: "Bathroom", line1: "I need:", line2: "Bathroom" },
  help:     { category: "need", label: "Help",     line1: "PLEASE:", line2: "Need Help" },
};

function express(moodKey) {
  const key = String(moodKey || "").toLowerCase().trim();
  const item = MOODS[key];
  if (!item) {
    return {
      ok: false,
      error: "Unknown mood. Valid options: " + Object.keys(MOODS).join(", "),
    };
  }
  return {
    ok: true,
    mood: key,
    category: item.category,
    label: item.label,
    lcd: {
      line1: item.line1.slice(0, 16),
      line2: item.line2.slice(0, 16),
    },
  };
}

const HTML_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>SilentExpresser — Virtual LCD Interface</title>
<style>
  :root {
    --bg: #0f172a;
    --panel: #1e293b;
    --border: #334155;
    --text: #f8fafc;
    --muted: #94a3b8;
    --accent: #38bdf8;
    --amber: #f59e0b;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    background: var(--bg);
    color: var(--text);
    padding: 24px 16px;
  }
  .wrap { max-width: 900px; margin: 0 auto; display: grid; gap: 18px; }
  header { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }
  h1 { margin: 0; font-size: 22px; }
  .pill {
    font-size: 12px; background: #064e3b; color: #6ee7b7;
    border: 1px solid #059669; padding: 4px 10px; border-radius: 999px;
  }
  .card {
    background: var(--panel); border: 1px solid var(--border);
    border-radius: 12px; padding: 18px;
  }
  .lcd-frame { background: #1f2937; border: 4px solid #475569; border-radius: 10px; padding: 16px; text-align: center; }
  .lcd {
    background: #a3e635; color: #14532d;
    font-family: "Courier New", ui-monospace, monospace;
    font-weight: 700; font-size: 24px; letter-spacing: 1px; line-height: 1.5;
    padding: 14px 10px; border-radius: 6px; min-height: 88px;
    display: flex; flex-direction: column; justify-content: center;
    box-shadow: inset 0 2px 8px rgba(0,0,0,0.35);
  }
  .lcd .hint { font-size: 11px; font-weight: 400; color: #166534; margin-top: 6px; letter-spacing: 0; }
  .section-title { font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: var(--muted); margin: 0 0 10px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
  button.mood-btn {
    background: #0f172a; color: var(--text); border: 1px solid var(--border);
    border-radius: 10px; padding: 12px 10px; font-size: 14px; font-weight: 600;
    cursor: pointer; transition: transform 0.08s ease, border-color 0.15s ease, background 0.15s ease;
  }
  button.mood-btn:hover { border-color: var(--accent); background: #172554; }
  button.mood-btn:active { transform: scale(0.97); }
  button.mood-btn.feel { border-left: 4px solid var(--accent); }
  button.mood-btn.need { border-left: 4px solid var(--amber); }
  .controls { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 12px; }
  .toggle { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); cursor: pointer; }
  .btn-secondary {
    background: #334155; color: var(--text); border: 0; border-radius: 8px;
    padding: 8px 12px; font-size: 13px; cursor: pointer;
  }
  .endpoint-list { display: grid; gap: 10px; }
  .endpoint-row {
    display: flex; justify-content: space-between; align-items: center; gap: 12px;
    background: #0f172a; border: 1px solid var(--border); border-radius: 8px;
    padding: 10px 12px; flex-wrap: wrap;
  }
  .endpoint-row code { color: #86efac; font-size: 13px; }
  .endpoint-row span { color: var(--muted); font-size: 12px; }
  .endpoint-row a {
    color: var(--accent); text-decoration: none; font-size: 12px; font-weight: 600;
  }
  .endpoint-row a:hover { text-decoration: underline; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <h1>SilentExpresser</h1>
      <div style="font-size:13px;color:#94a3b8;margin-top:4px;">
        Virtual 16×2 LCD &amp; Cloud Companion for the Arduino Communicator
      </div>
    </div>
    <span class="pill">CLOUDFLARE EDGE • ONLINE</span>
  </header>

  <section class="card">
    <h2 class="section-title">Virtual 16×2 Character LCD</h2>
    <div class="lcd-frame">
      <div class="lcd">
        <div id="lcdLine1">SilentExpresser</div>
        <div id="lcdLine2">Select a mood...</div>
        <div class="hint">Mirrors the physical Arduino LCD (16 chars per line)</div>
      </div>
    </div>
  </section>

  <section class="card">
    <h2 class="section-title">Feelings (Blue) &amp; Needs (Amber)</h2>
    <div class="grid" id="buttonGrid"></div>

    <div class="controls">
      <label class="toggle">
        <input type="checkbox" id="speakToggle" />
        Speak aloud (browser voice)
      </label>
      <button class="btn-secondary" onclick="resetLCD()">Reset LCD</button>
    </div>
  </section>

  <section class="card">
    <h2 class="section-title">Cloud API Endpoints</h2>
    <div class="endpoint-list">
      <div class="endpoint-row">
        <div><code>GET /api/moods</code><br><span>List all available feelings and needs</span></div>
        <a href="/api/moods" target="_blank">Open Endpoint →</a>
      </div>
      <div class="endpoint-row">
        <div><code>GET /api/express?mood=hungry</code><br><span>Get LCD lines as JSON</span></div>
        <a href="/api/express?mood=hungry" target="_blank">Open Endpoint →</a>
      </div>
      <div class="endpoint-row">
        <div><code>GET /api/serial?mood=hungry</code><br><span>Serial trace as JSON</span></div>
        <a href="/api/serial?mood=hungry" target="_blank">Open Endpoint →</a>
      </div>
      <div class="endpoint-row">
        <div><code>GET /serial?mood=hungry</code><br><span>Plain-text Arduino serial monitor output</span></div>
        <a href="/serial?mood=hungry" target="_blank">Open Endpoint →</a>
      </div>
      <div class="endpoint-row">
        <div><code>GET /health</code><br><span>Service health check</span></div>
        <a href="/health" target="_blank">Open Endpoint →</a>
      </div>
    </div>
  </section>
</div>

<script>
function speakText(text) {
  const enabled = document.getElementById('speakToggle').checked;
  if (!enabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function updateLCD(line1, line2) {
  document.getElementById('lcdLine1').textContent = String(line1 || '').slice(0, 16);
  document.getElementById('lcdLine2').textContent = String(line2 || '').slice(0, 16);
}

function resetLCD() {
  updateLCD('SilentExpresser', 'Select a mood...');
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

async function selectMood(key) {
  const res = await fetch('/api/express?mood=' + encodeURIComponent(key));
  const data = await res.json();
  if (data.ok) {
    updateLCD(data.lcd.line1, data.lcd.line2);
    speakText(data.lcd.line1 + ' ' + data.lcd.line2);
  } else {
    updateLCD('ERROR', 'Unknown mood');
  }
}

async function loadMoods() {
  const res = await fetch('/api/moods');
  const data = await res.json();
  const grid = document.getElementById('buttonGrid');
  grid.innerHTML = '';
  for (const item of (data.moods || [])) {
    const btn = document.createElement('button');
    btn.className = 'mood-btn ' + item.category;
    btn.textContent = item.label;
    btn.onclick = () => selectMood(item.key);
    grid.appendChild(btn);
  }
}

loadMoods();
</script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(HTML_PAGE, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ status: "ok", service: "silent-expresser" });
    }

    if (request.method === "GET" && url.pathname === "/api/moods") {
      const moods = Object.entries(MOODS).map(([key, v]) => ({
        key,
        label: v.label,
        category: v.category,
      }));
      return Response.json({ ok: true, moods });
    }

    if (url.pathname === "/api/express") {
      let mood = url.searchParams.get("mood");
      if (request.method === "POST") {
        try {
          const body = await request.json();
          mood = body.mood ?? mood;
        } catch {}
      }
      const result = express(mood);
      return Response.json(result, { status: result.ok ? 200 : 400 });
    }

    if (url.pathname === "/api/serial" || url.pathname === "/serial") {
      const mood = url.searchParams.get("mood") || "hungry";
      const result = express(mood);

      if (url.pathname === "/api/serial") {
        return Response.json({
          request: "GET /api/express?mood=" + mood,
          status: result.ok ? 200 : 400,
          response: result,
        });
      }

      const text =
        "> GET /api/express?mood=" + mood + "\\n" +
        "< HTTP " + (result.ok ? 200 : 400) + "\\n" +
        JSON.stringify(result, null, 2);

      return new Response(text, {
        status: 200,
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  },
};
