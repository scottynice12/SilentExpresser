# 💬 SilentExpresser

> *Giving a voice to those who need it most, one expression at a time.*

## 🌐 Live Demo & API Links

- **Virtual LCD Web Interface (No install needed):**  
  https://silent-expresser.scotttran24.workers.dev/
- **Mood List API:**  
  https://silent-expresser.scotttran24.workers.dev/api/moods
- **Express a Mood API:**  
  https://silent-expresser.scotttran24.workers.dev/api/express?mood=hungry
- **Serial Monitor Output (Plain Text):**  
  https://silent-expresser.scotttran24.workers.dev/serial?mood=hungry
- **Serial JSON Trace:**  
  https://silent-expresser.scotttran24.workers.dev/api/serial?mood=hungry
- **Health Check:**  
  https://silent-expresser.scotttran24.workers.dev/health

---

## 💙 About the Project

Communication is a fundamental human right, yet millions of individuals face daily challenges with speech due to medical conditions, disabilities, or being non-verbal. Frustration often builds when expressing basic, urgent emotional or physical needs is hindered by a lack of an immediate outlet.

**SilentExpresser** is an empathetic, lightweight embedded systems project built to bridge that gap. Designed with simplicity in mind, it allows a user to select their current mood or urgent need and instantly display a clear message on a 16×2 LCD screen for caretakers, family, or friends to read.

Our mission is to prove that assistive technology doesn't have to be expensive, complex, or out of reach—it can be built with empathy and accessible code.

---

## 🔄 Before & After: How We Improved It

| Stage | What It Was (Before) | How We Improved It (After) |
| :--- | :--- | :--- |
| **Access** | Only viewable by loading an Arduino simulation in Wokwi. | Added a live **Cloudflare Worker web interface** at `/` that anyone can open in a browser. |
| **Input** | Analog potentiometer slider inside the Wokwi simulator. | Clickable **Feelings (Blue)** and **Needs (Amber)** button pad, plus browser **text-to-speech** ("Speak aloud"). |
| **Cloud API** | No backend, no external endpoints. | Added JSON APIs (`/api/moods`, `/api/express`, `/api/serial`) and a plain-text `/serial` monitor output. |
| **Deployment** | Manual copy-paste into Wokwi. | Automated CI/CD with **GitHub Actions + Wrangler** on every push to `main`. |
| **Cost & Hosting** | Local browser simulation only. | Runs serverless on **Cloudflare Workers permanent free tier** (up to 100,000 requests/day, $0 cost). |

---

## 🛠️ How It Works (Hardware & Cloud Logic)

### 1. Arduino Hardware Simulation (Original)
- **Input:** A slide potentiometer acts as a mood-selector dial.
- **Processing:** The Arduino Uno reads the analog voltage and maps it to a mood/need index.
- **Output:** An I2C 16×2 LCD displays messages like `I feel: Happy` or `I need: Food`.

### 2. Cloud Companion (New Upgrade)
- **Frontend (`/`):** Mirrors the physical 16×2 LCD in the browser, limited to 16 characters per line.
- **Buttons:** Lets the user pick between **Feelings** (`Happy`, `Sad`, `Tired`, `Anxious`) and **Needs** (`Pain`, `Hungry`, `Thirsty`, `Bathroom`, `Help`).
- **Voice:** Optional browser speech synthesis reads the LCD lines aloud.
- **API (`/api/*` & `/serial`):** Returns structured JSON or plain-text serial output so external apps or hardware can query the same logic.
- **Auto-Deploy:** Every commit to `main` deploys automatically through GitHub Actions.

---

## 🚀 How to Run It Online (No Hardware Required!)

### Option A: Instant Cloud Web Interface (Fastest)
1. Open the live interface:  
   https://silent-expresser.scotttran24.workers.dev/
2. Click any mood/need button (e.g., **Hungry**, **Help**, **Happy**).
3. Watch the virtual 16×2 LCD update and check the API endpoint links at the bottom.
4. Optionally check **"Speak aloud"** to hear the browser read the message.

### Option B: Wokwi Arduino Hardware Simulation
1. Head over to **[Wokwi.com](https://wokwi.com)**.
2. Create a new **Arduino Uno** project.
3. Replace `sketch.ino` with the code in this repository.
4. Replace `diagram.json` with the layout in this repository.
5. *(Optional)* In Wokwi's **Library Manager**, search for `LiquidCrystal_I2C` and install it.
6. Click the green **Play** button and drag the virtual slider.

---

## 📂 Project Files

### Hardware / Simulation
- **`sketch.ino`** — Arduino C++ firmware logic.
- **`diagram.json`** — Wiring layout for Arduino Uno, I2C LCD, and potentiometer.
- **`libraries.txt`** — Wokwi library list (`LiquidCrystal_I2C`).

### Cloud Companion
- **`src/index.js`** — Cloudflare Worker containing the virtual LCD interface, mood data, and API routes.
- **`wrangler.toml`** — Cloudflare Worker project configuration.
- **`.github/workflows/deploy.yml`** — GitHub Actions workflow that deploys the Worker on push to `main`.

---

## 🌱 Future Improvements

We believe technology should always evolve to be more inclusive. Future goals for SilentExpresser include:
- Expanding the emotional and physical vocabulary options.
- Adding a buzzer/alarm feature for emergency **NEED HELP** states.
- Connecting physical Arduino hardware directly to the Cloudflare `/api/express` endpoint so both simulator and cloud stay in sync.
- Transitioning from a virtual simulation to a physical, wearable prototype using lightweight 3D printing.

*Built with care to make the world a little more communicative.*
