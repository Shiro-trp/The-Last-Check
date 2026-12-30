"use strict";

/* ========================================
    アイテム管理
======================================== */

const MAX_INVENTORY = 4;

let inventoryItems = [];
let selectedItem = null;
let flashlightOn = false;

/* SVGアイコン */
function getItemIconSvg(id) {
  const icons = {
    flashlight: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 3h10l2 7-3 3v12l-4 4-4-4V13l-3-3 2-7Z" fill="#c7cbd0" stroke="#34383d" stroke-width="1.6"/><path d="M11 8h10M13 13h6M13 19h6" stroke="#59616a" stroke-width="1.5"/><path d="M13 3h6l1 4h-8l1-4Z" fill="#f3d77a"/></svg>',
    musicRoomKey: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="10" cy="11" r="5.5" fill="none" stroke="#e2c46e" stroke-width="3"/><path d="M14 15 27 28m-4-4 3-3m-7-1 3-3" fill="none" stroke="#e2c46e" stroke-width="3"/><circle cx="10" cy="11" r="1.5" fill="#e2c46e"/></svg>'
  };
  return icons[id] || '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="5" width="22" height="22" rx="3" fill="none" stroke="#c7cbd0" stroke-width="2"/><path d="M10 16h12M16 10v12" stroke="#c7cbd0" stroke-width="2"/></svg>';
}
/* ========================================
    アイテム操作
======================================== */

// アイテムを追加
function addItem(id, nameKey, icon) {
  // すでに所持している場合
  if (inventoryItems.some(item => item.id === id)) {
    return false;
  }

  // 最大所持数を超える場合
  if (inventoryItems.length >= MAX_INVENTORY) {
    setMessage("inventoryFull");
    return false;
  }

  inventoryItems.push({
    id,
    nameKey,
    icon
  });

  renderInventory();
  return true;
}

// アイテム欄を描画
function renderInventory() {
  inventorySlots.innerHTML = "";

  inventory.hidden = inventoryItems.length === 0;

  inventoryItems.forEach(item => {
    const slot = document.createElement("button");

    slot.className = "inventory-slot";
    slot.type = "button";

    if (selectedItem === item.id) {
    slot.classList.add("selected");
    }

    if (item.id === "flashlight" && flashlightOn) {
    slot.classList.add("flashlight-on");
    }

    const icon = document.createElement("span");
    icon.className = "inventory-icon";
    icon.innerHTML = getItemIconSvg(item.id);
    icon.setAttribute("aria-hidden", "true");
    slot.setAttribute("aria-label", t(item.nameKey));

    slot.append(icon);

    slot.addEventListener("click", () => {

  // 懐中電灯の場合
  if (item.id === "flashlight") {
    flashlightOn = !flashlightOn;

    // ONにしたら他のアイテムの選択を解除
    if (flashlightOn) {
      selectedItem = null;
    }

    renderInventory();
    updateFlashlightPosition();
    updateAreaButtons();
    return;
  }

  // その他のアイテム
  const wasFlashlightOn = flashlightOn;

  selectedItem = selectedItem === item.id
    ? null
    : item.id;

  // 他のアイテムを選択したら懐中電灯をOFF
  if (selectedItem !== null) {
    flashlightOn = false;
  }

  renderInventory();

  if (wasFlashlightOn && !flashlightOn) {
    updateFlashlightPosition();
  }

  // アイテム選択に合わせてエリアボタンを即時更新
  updateAreaButtons();
});
    
    inventorySlots.appendChild(slot);
  });
}

// アイテムを消費
function removeItem(id) {
  inventoryItems = inventoryItems.filter(
    item => item.id !== id
  );

  if (selectedItem === id) {
    selectedItem = null;
  }

  renderInventory();
}


let remainingSeconds = TIME_LIMIT;
let timerInterval = null;

let currentRoomIndex = 0;
let inMusicRoom = true;
let inHallway = false;
let gameFinished = false;
let isBusy = false;

let selectedEquipment = null;
let actionTimer = null;

let playerX = 0;
let facing = 1;
let moveDirection = 0;
let lastTime = 0;
let animationId = null;

let hallPlayerX = 0;
let hallFacing = 1;
let hallDirection = 0;
let hallLastTime = 0;
let hallAnimationId = null;

let currentMessageKey = "initialMessage";
let currentMessageValues = {};
let messageTimeout = null;

// アイテム状態を初期化
function resetInventory() {
  inventoryItems = [];
  selectedItem = null;
  flashlightOn = false;

  renderInventory();
  updateFlashlightPosition();
}