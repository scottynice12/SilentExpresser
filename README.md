# 💬 SilentExpresser

> *Giving a voice to those who need it most, one expression at a time.*

## 🌐 Live Demo

- **Virtual LCD Web Interface:**  
  https://silent-expresser.scotttran24.workers.dev/

---

## 💙 About the Project

Communication is a fundamental human right, yet millions of individuals face daily challenges with speech due to medical conditions, disabilities, or being non-verbal. Frustration often builds when expressing basic, urgent emotional or physical needs is hindered by a lack of an immediate outlet.

**SilentExpresser** is an empathetic, lightweight embedded systems project built to bridge that gap. Designed with simplicity in mind, it allows a user to select their current mood or urgent need and instantly display a clear message on a 16×2 LCD screen for caretakers, family, or friends to read.

Our mission is to prove that assistive technology doesn't have to be expensive, complex, or out of reach—it can be built with empathy and accessible code.

---

## 🔄 Before & After: How We Improved It

| Stage | Before | After |
| :--- | :--- | :--- |
| **Access** | Only runnable inside the Wokwi Arduino simulator. | Added a live **Cloudflare Worker web interface** anyone can open in a browser. |
| **Input** | Analog potentiometer slider in Wokwi. | Clean clickable **Feelings (Blue)** and **Needs (Amber)** buttons, plus optional **text-to-speech**. |
| **Interface** | Simulator-only LCD. | Dedicated **Virtual 16×2 LCD** page that mirrors the physical screen (16 chars per line), with a Reset button. |
| **Cloud Backend** | None. | Lightweight JSON API routes (`/api/moods`, `/api/express`) running serverless at the edge. |
| **Deployment** | Manual copy-paste into Wokwi. | Automated CI/CD with **GitHub Actions + Wrangler** on every push to `main`. |
| **Cost** | Local simulation only. | **Cloudflare Workers permanent free tier** (up to 100,000 requests/day, $0 cost). |

---

## 🛠️ How It Works

### Hardware Simulation (Arduino Uno)
- **Input:** Slide potentiometer mapped across mood/need slots.
- **Processing:** Arduino reads the analog value and selects the matching message.
- **Output:** I2C 16×2 LCD shows messages like `I feel: Happy : )` or `I need: Food`.

### Cloud Companion (Web Interface)
- **Virtual LCD (`/`):** Displays the same two-line, 16-character messages.
- **Buttons:** Choose a feeling (`Happy`, `Sad`, `Tired`, `Anxious`) or need (`Pain`, `Hungry`, `Thirsty`, `Bathroom`, `Help`).
- **Voice:** Optional checkbox uses the browser's speech synthesizer to read the message aloud.
- **Backend:** The UI calls `/api/express?mood=...` behind the scenes to fetch the LCD text.

---

## 🔌 Cloud API Endpoints

The Worker also exposes these endpoints if you want to connect external hardware, scripts, or apps:

| Method | Endpoint | Description | Example |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Interactive Virtual 16×2 LCD web interface | [Open UI](https://silent-expresser.scotttran24.workers.dev/) |
| `GET` | `/api/moods` | Returns JSON list of all available feelings and needs | [Open `/api/moods`](https://silent-expresser.scotttran24.workers.dev/api/moods) |
| `GET` / `POST` | `/api/express?mood=hungry` | Returns the two LCD lines for a chosen mood (`mood` query param or JSON body `{ "mood": "hungry" }`) | [Open `/api/express?mood=hungry`](https://silent-expresser.scotttran24.workers.dev/api/express?mood=hungry) |
| `GET` | `/api/serial?mood=hungry` | Returns a JSON wrapper describing the API call and LCD response | [Open `/api/serial?mood=hungry`](https://silent-expresser.scotttran24.workers.dev/api/serial?mood=hungry) |
| `GET` | `/serial?mood=hungry` | Returns plain-text Arduino-style serial monitor output | [Open `/serial?mood=hungry`](https://silent-expresser.scotttran24.workers.dev/serial?mood=hungry) |
| `GET` | `/health` | Service health check (`{"status":"ok"}`) | [Open `/health`](https://silent-expresser.scotttran24.workers.dev/health) |

### Supported Mood Keys
`happy`, `sad`, `tired`, `anxious`, `pain`, `hungry`, `thirsty`, `bathroom`, `help`

### Example API Response (`/api/express?mood=hungry`)
```json
{
  "ok": true,
  "mood": "hungry",
  "category": "need",
  "label": "Hungry",
  "lcd": {
    "line1": "I need:",
    "line2": "Food"
  }
}
