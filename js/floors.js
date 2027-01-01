"use strict";

/* ========================================
   ver.0.5.0 / 2・3階の廊下構成
======================================== */
const floorDoors = $("floor-doors");
const floorLandmarks = $("floor-landmarks");
const staircase1Button = $("staircase-1-button");
const staircase2Button = $("staircase-2-button");
const administratorElement = $("administrator");

const FLOOR_LAYOUTS = {
  1: {
    doors: [
      { index: 0, x: 350 }, { index: 1, x: 550 }, { index: 2, x: 750 }
    ],
    landmarks: [
      { type: "stair", x: 160, key: "staircase1" },
      { type: "toilet", x: 940, key: "toilet" },
      { type: "stair", x: 1080, key: "staircase2" }
    ],
    branch: true,
    entrance: true
  },
  2: {
    doors: [
      { index: 3, x: 340 }, { index: 4, x: 510 }, { index: 5, x: 680 },
      { index: 6, x: 1190 }, { index: 7, x: 1390 }
    ],
    landmarks: [
      { type: "stair", x: 160, key: "staircase1" },
      { type: "toilet", x: 880, key: "toilet" },
      { type: "stair", x: 1050, key: "staircase2" }
    ],
    branch: false,
    entrance: false
  },
  3: {
    doors: [
      { index: 8, x: 350 }, { index: 9, x: 600 }, { index: 10, x: 850 }
    ],
    landmarks: [
      { type: "toilet", x: 1080, key: "toilet" },
      { type: "stair", x: 1270, key: "staircase2" }
    ],
    branch: false,
    entrance: false
  }
};

function renderFloorLayout() {
  const layout = FLOOR_LAYOUTS[currentFloor];
  floorDoors.replaceChildren();
  floorLandmarks.replaceChildren();
  hallDoorPositions = [];

  layout.doors.forEach(({ index, x }) => {
    const door = document.createElement("div");
    door.className = "hall-door";
    door.style.left = x + "px";
    door.dataset.roomIndex = String(index);
    const label = document.createElement("span");
    label.textContent = t(classrooms[index].nameKey);
    door.append(label);
    floorDoors.append(door);
    hallDoorPositions.push(x);
  });

  layout.landmarks.forEach(({ type, x, key }) => {
    const landmark = document.createElement("div");
    landmark.className = type === "stair" ? "floor-stair" : "floor-toilet";
    landmark.style.left = x + "px";
    // 階段・トイレは建築物として描画し、廊下内の案内標識は置かない。
    landmark.setAttribute("aria-label", t(key));
    floorLandmarks.append(landmark);
  });

  const branchDoor = $("branch-hallway-door");
  const entrance = $("entrance");
  branchDoor.hidden = !layout.branch;
  entrance.hidden = !layout.entrance;
  administratorElement.hidden = currentFloor !== 1;
  branchDoor.style.left = "1260px";
  entrance.style.left = "1500px";

  const indicator = $("floor-indicator");
  if (indicator) indicator.textContent = currentFloor + t("floorLabel");
}

function findNearbyDoor() {
  const center = hallPlayerLeftOffset + hallPlayerX + hallPlayer.offsetWidth / 2;
  const localIndex = hallDoorPositions.findIndex(position =>
    Math.abs(center - (position + 50)) < 75
  );
  return localIndex < 0 ? -1 : FLOOR_ROOM_INDEXES[currentFloor][localIndex];
}

function updateFloorNavigationButtons() {
  if (!inHallway || gameFinished) {
    staircase1Button.hidden = true;
    staircase2Button.hidden = true;
    return;
  }
  const center = hallPlayerLeftOffset + hallPlayerX + hallPlayer.offsetWidth / 2;
  const nearStair1 = Math.abs(center - 210) < 85;
  const nearStair2 = Math.abs(center - (currentFloor === 3 ? 1320 : 1130)) < 85;
  staircase1Button.hidden = currentFloor === 3 || !nearStair1;
  staircase2Button.hidden = !nearStair2;
}

const baseUpdateAreaButtons = updateAreaButtons;
updateAreaButtons = function() {
  baseUpdateAreaButtons();
  updateFloorNavigationButtons();
  if (inHallway && currentFloor !== 1) {
    enterBranchHallwayButton.hidden = true;
    exitSchoolButton.hidden = true;
  }
};

function changeFloor(staircase) {
  if (!inHallway || gameFinished) return;
  if (staircase === 1) {
    if (currentFloor === 1) currentFloor = 2;
    else if (currentFloor === 2) currentFloor = 1;
    else return;
  } else {
    if (currentFloor === 1) currentFloor = 2;
    else if (currentFloor === 2) currentFloor = 3;
    else currentFloor = 2;
  }

  // 階移動時に直前の教室・管理棟シーンや選択中の設備を残さない。
  stopHallMoving();
  stopMoving();
  resetMoveInput();
  selectedEquipment = null;
  fixButton.hidden = true;
  inspectButton.hidden = false;
  room.hidden = true;
  hallwayScene.hidden = false;
  branchHallwayScene.hidden = true;
  staffEntranceScene.hidden = true;
  staffOfficeScene.hidden = true;
  inMusicRoom = false;
  inBranchHallway = false;
  inStaffOffice = false;
  inStaffEntrance = false;
  inHallway = true;

  renderFloorLayout();
  hallPlayerX = staircase === 1 ? 125 : (currentFloor === 3 ? 1235 : 1015);
  hallFacing = 1;
  hallDirection = 0;
  updateHallPlayer();
  updateAreaButtons();
  setMessage("floorChanged", { floor: currentFloor });
  if (currentFloor === 3 && !thirdFloorApplicationShown) {
    thirdFloorApplicationShown = true;
    showEventEffect({
      id: "third-floor-application-overlay",
      titleKey: "thirdFloorApplicationTitle",
      descriptionKey: "thirdFloorApplicationDescription",
      duration: 3500
    });
  }
}

staircase1Button.addEventListener("click", () => changeFloor(1));
staircase2Button.addEventListener("click", () => changeFloor(2));

/* 画面遷移時も現在階の教室位置を維持する */
const originalShowHallway = showHallway;
showHallway = function() {
  originalShowHallway();
  if (!inHallway) return;
  renderFloorLayout();
  const localIndex = FLOOR_ROOM_INDEXES[currentFloor].indexOf(currentRoomIndex);
  hallPlayerX = inMusicRoom && currentFloor === 1
    ? 0
    : hallDoorPositions[Math.max(0, localIndex)] - 12;
  updateHallPlayer();
};

renderFloorLayout();
