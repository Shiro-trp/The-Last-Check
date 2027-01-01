import fs from "node:fs";

const read = path => fs.readFileSync(path, "utf8");
const html = read("index.html");
const main = read("js/main.js");
const floors = read("js/floors.js");
const language = read("js/language.js");
const index = read("js/index.js");
const worker = read("service-worker.js");
const eventStyles = read("css/events.css");
const game = read("js/game.js");
const survival = read("js/survival.js");
const ui = read("js/ui.js");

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
const missingTranslations = requiredKeys.filter(key =>
  (language.match(new RegExp(key + ":", "g")) || []).length < 2
);
const missingFeatures = [
  ["11 classroom records", /1, 2, 3, 4, 5, 6, 7, 8/.test(main) && /secondGradeClassroom/.test(main)],
  ["floor script loaded", index.includes('"floors.js"')],
  ["all three floor layouts", /1:\s*\{/.test(floors) && /2:\s*\{/.test(floors) && /3:\s*\{/.test(floors)],
  ["third-floor application event", floors.includes("thirdFloorApplicationTitle")],
  ["school completion event", main.includes("schoolCompletionTitle")],
  ["both event overlays styled", eventStyles.includes("#third-floor-application-overlay.show") && eventStyles.includes("#school-completion-overlay.show")],
  ["floor-to-room mapping", floors.includes("FLOOR_ROOM_INDEXES[currentFloor][localIndex]")],
  ["PWA cache v48", worker.includes("the-last-check-pwa-v48")],
  ["new floor script cached", worker.includes('"./js/floors.js"')],
  ["legacy activity selection removed", !html.includes('id="activity-screen"') && !main.includes("selectedActivity") && !read("js/ui.js").includes("activityChoiceButtons")],
  ["floor transition clears stale scenes", floors.includes("room.hidden = true") && floors.includes("branchHallwayScene.hidden = true")],
  ["floor HUD is outside the scrolling corridor", html.indexOf('id="floor-indicator"') < html.indexOf('id="hallway-world"')],
  ["corridor landmark labels removed", floors.includes("landmark.setAttribute(\"aria-label\"") && !floors.includes("landmark.textContent = t(key)")],
  ["floor HUD always shown during gameplay", read("css/game.css").includes("body.game-started #floor-indicator")],
  ["door and stair bases align with corridor floor", read("css/room.css").includes("height: 145px") && read("css/room.css").includes("top: 50px")],
  ["start button enters survival progress", ui.includes("startButton.addEventListener") && ui.includes("SurvivalProgress.start()")],
  ["survival day reset does not return to title", survival.includes("restartGame({ returnToTitle: false })")],
  ["restart title navigation is optional", game.includes("function restartGame(options = {})") && game.includes("options.returnToTitle !== false") && game.includes("titleScreen.style.display = returnToTitle ? \"flex\" : \"none\"")],
  ["normal restart still clears gameplay state", game.includes("if (returnToTitle) document.body.classList.remove(\"game-started\")")]
].filter(([, ok]) => !ok).map(([name]) => name);

if (duplicates.length || missingIds.length || missingTranslations.length || missingFeatures.length) {
  console.error(JSON.stringify({ duplicates, missingIds, missingTranslations, missingFeatures }, null, 2));
  process.exit(1);
}

console.log("v0.5.0 static integration checks passed: floors, events, translations, and PWA cache.");
