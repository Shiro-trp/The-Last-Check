import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");
const html = read("index.html");
const main = read("js/main.js");
const floors = read("js/floors.js");
const language = read("js/language.js");
const index = read("js/index.js");
const worker = read("service-worker.js");
const eventStyles = read("css/events.css");

const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
const requiredIds = [
  "floor-indicator", "floor-doors", "floor-landmarks",
  "staircase-1-button", "staircase-2-button"
];
const requiredKeys = [
  "classroom4", "classroom5", "classroom6", "classroom7", "classroom8",
  "secondGradeClassroom1", "secondGradeClassroom2", "secondGradeClassroom3",
  "toilet", "staircase1", "staircase2", "floorLabel", "floorChanged",
  "thirdFloorApplicationTitle", "thirdFloorApplicationDescription",
  "schoolCompletionTitle", "schoolCompletionDescription"
];

const missingIds = requiredIds.filter(id => !ids.includes(id));
const missingJa = requiredKeys.filter(key => !language.slice(language.indexOf("ja: {"), language.indexOf("\\n  },\\n\\n  en:")).includes(key + ":"));
const missingEn = requiredKeys.filter(key => !language.slice(language.indexOf("en: {")).includes(key + ":"));
const missingFeatures = [
  ["11 classroom records", /1, 2, 3, 4, 5, 6, 7, 8/.test(main) && /secondGradeClassroom/.test(main)],
  ["floor script loaded", index.includes('"floors.js"')],
  ["all three floor layouts", /1:\s*\{/.test(floors) && /2:\s*\{/.test(floors) && /3:\s*\{/.test(floors)],
  ["third-floor application event", floors.includes("thirdFloorApplicationTitle")],
  ["school completion event", main.includes("schoolCompletionTitle")],
  ["both event overlays styled", eventStyles.includes("#third-floor-application-overlay.show") && eventStyles.includes("#school-completion-overlay.show")],
  ["floor-to-room mapping", floors.includes("FLOOR_ROOM_INDEXES[currentFloor][localIndex]")],
  ["PWA cache v46", worker.includes("the-last-check-pwa-v46")],
  ["new floor script cached", worker.includes('"./js/floors.js"')]
].filter(([, ok]) => !ok).map(([name]) => name);

if (duplicates.length || missingIds.length || missingJa.length || missingEn.length || missingFeatures.length) {
  console.error(JSON.stringify({ duplicates, missingIds, missingJa, missingEn, missingFeatures }, null, 2));
  process.exit(1);
}

console.log("v0.5.0 static integration checks passed: floors, events, translations, and PWA cache.");
