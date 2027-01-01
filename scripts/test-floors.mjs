import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const makeElement = () => ({
  hidden: false,
  style: {},
  dataset: {},
  children: [],
  offsetWidth: 64,
  textContent: "",
  setAttribute(name, value) { this[name] = value; },
  replaceChildren() { this.children = []; },
  append(child) { this.children.push(child); },
  addEventListener(name, handler) { this["on" + name] = handler; }
});

const elements = new Map();
for (const id of [
  "floor-doors", "floor-landmarks", "staircase-1-button",
  "staircase-2-button", "administrator", "branch-hallway-door",
  "entrance", "floor-indicator", "enter-branch-hallway", "exit-school-button"
]) elements.set(id, makeElement());
for (const id of ["room", "hallway-scene", "branch-hallway-scene", "staff-entrance-scene", "staff-office-scene", "fix-button", "inspect-button"]) {
  elements.set(id, makeElement());
}

const events = [];
const context = {
  $: id => elements.get(id),
  document: { createElement: () => makeElement() },
  currentFloor: 1,
  thirdFloorApplicationShown: false,
  FLOOR_ROOM_INDEXES: { 1: [0, 1, 2], 2: [3, 4, 5, 6, 7], 3: [8, 9, 10] },
  classrooms: Array.from({ length: 11 }, (_, i) => ({ nameKey: "room" + i })),
  hallDoorPositions: [250, 600, 950],
  hallPlayerLeftOffset: 30,
  hallPlayer: { offsetWidth: 64 },
  hallPlayerX: 0,
  hallFacing: 1,
  hallDirection: 0,
  gameFinished: false,
  inHallway: true,
  inMusicRoom: false,
  inBranchHallway: false,
  inStaffOffice: false,
  inStaffEntrance: false,
  selectedEquipment: { id: "old" },
  fixButton: elements.get("fix-button"),
  inspectButton: elements.get("inspect-button"),
  enterBranchHallwayButton: elements.get("enter-branch-hallway"),
  exitSchoolButton: elements.get("exit-school-button"),
  room: elements.get("room"),
  hallwayScene: elements.get("hallway-scene"),
  branchHallwayScene: elements.get("branch-hallway-scene"),
  staffEntranceScene: elements.get("staff-entrance-scene"),
  staffOfficeScene: elements.get("staff-office-scene"),
  stopMoving() {},
  resetMoveInput() {},
  stopHallMoving() {},
  updateHallPlayer() {},
  updateAreaButtons() {},
  showHallway() {},
  setMessage() {},
  t: key => key === "floorLabel" ? "階" : key,
  showEventEffect: event => events.push(event)
};

vm.runInNewContext(fs.readFileSync("js/floors.js", "utf8"), context);

assert.equal(elements.get("floor-doors").children.length, 3);
assert.equal(elements.get("floor-landmarks").children.length, 3);
assert.equal(elements.get("floor-indicator").textContent, "1階");
assert.equal(elements.get("floor-landmarks").children.every(item => item.textContent === ""), true, "corridor landmarks must not show signage");

elements.get("room").hidden = false;
elements.get("branch-hallway-scene").hidden = false;
context.inMusicRoom = true;
context.inBranchHallway = true;
context.selectedEquipment = { id: "stale" };
context.changeFloor(1);
assert.equal(elements.get("room").hidden, true);
assert.equal(elements.get("hallway-scene").hidden, false);
assert.equal(elements.get("branch-hallway-scene").hidden, true);
assert.equal(context.inMusicRoom, false);
assert.equal(context.inBranchHallway, false);
assert.equal(context.selectedEquipment, null);
assert.equal(elements.get("fix-button").hidden, true);
assert.equal(context.currentFloor, 2);
assert.equal(elements.get("floor-indicator").textContent, "2階");
assert.equal(elements.get("floor-doors").children.length, 5);
assert.equal(context.findNearbyDoor(), -1);

context.hallPlayerX = 340 - 12;
assert.equal(context.findNearbyDoor(), 3);

context.changeFloor(2);
assert.equal(context.currentFloor, 3);
assert.equal(elements.get("floor-indicator").textContent, "3階");
assert.equal(elements.get("floor-doors").children.length, 3);
assert.equal(elements.get("administrator").hidden, true);
assert.equal(events.length, 1);

context.hallPlayerX = 350 - 12;
assert.equal(context.findNearbyDoor(), 8);

context.changeFloor(2);
assert.equal(context.currentFloor, 2);
context.changeFloor(2);
assert.equal(context.currentFloor, 3);
assert.equal(events.length, 1, "third-floor application event should play only once per day");

console.log("v0.5.0 floor navigation tests passed.");
