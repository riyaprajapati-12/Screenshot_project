// index.js
const path = require("path");
const fs = require("fs");
const screenshot = require("screenshot-desktop");
const { keyboard, Key, sleep } = require("@nut-tree-fork/nut-js");

const COUNTER_FILE = path.join(__dirname, 'counter.txt');


const SAVE_DIR = path.join(__dirname, "screenshots"); // folder for screenshots
const CYCLE_MS = 5000;   // total cycle time = 5 sec
const SHOT_AT_MS = 4000; // 4th second → screenshot


// Ensure screenshots folder exists
if (!fs.existsSync(SAVE_DIR)) {
  fs.mkdirSync(SAVE_DIR, { recursive: true });
}

// Read counter from file safely
let counter = 1;
if (fs.existsSync(COUNTER_FILE)) {
  const val = parseInt(fs.readFileSync(COUNTER_FILE, 'utf-8').trim(), 10);
  if (!isNaN(val)) counter = val + 1;
}

// Get timestamp in YYYYMMDD_HHMMSS format
function getTimestamp() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}_${hh}-${mi}-${ss}`;
}


// Take screenshot and update counter file
async function takeScreenshot() {
  const serial = String(counter).padStart(4, "0"); // 0001, 0002...
  const filename = `${serial}-${getTimestamp()}.png`;
  const filepath = path.join(SAVE_DIR, filename);
  await screenshot({ filename: filepath });
  console.log("✅ Saved:", filename);

  // Update counter file
  fs.writeFileSync(COUNTER_FILE, counter.toString());
}

// Press down arrow
async function pressDownArrow() {
  await keyboard.pressKey(Key.Down);
  await keyboard.releaseKey(Key.Down);
  console.log("⬇️ Down arrow pressed");
}

// Main cycle function
async function cycle() {
  const start = Date.now();

  try {
    // 4th second → Screenshot
    const toShot = SHOT_AT_MS - (Date.now() - start);
    if (toShot > 0) await sleep(toShot);
    await takeScreenshot();

    // 5th second → Down key
    const toDown = CYCLE_MS - (Date.now() - start);
    if (toDown > 0) await sleep(toDown);
    await pressDownArrow();

    counter++;
  } catch (err) {
    console.error("❌ Error:", err);
  }

  // Next cycle (no drift)
  setImmediate(cycle);
}

// Start
console.log("▶️ Starting... Close terminal or press Ctrl+C to stop.");
console.log(`Screenshots will be saved in: ${SAVE_DIR}`);
cycle();
