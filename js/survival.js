"use strict";

/* ========================================
   ver.0.4.0 / 7日間サバイバル進行管理
======================================== */
const SurvivalProgress = (() => {
  const state = { day: 1, trust: 3, grades: [], times: [], active: false, finished: false, dayRecorded: false };
  const points = { S: 4, A: 3, B: 2, C: 1 };

  function finalGrade(total) {
    if (total === 28) return "S";
    if (total >= 26) return "A+";
    if (total >= 23) return "A";
    if (total >= 21) return "A-";
    if (total >= 18) return "B+";
    if (total >= 14) return "B";
    if (total >= 11) return "B-";
    return "C";
  }

  function updateTrust(grade) {
    if (grade === "S") state.trust = Math.max(1, state.trust - 1);
    else if (grade === "B") state.trust = Math.min(5, state.trust + 1);
    else if (grade === "C") {
      state.trust = state.trust === 1 ? 3 :
        state.trust === 2 ? 4 : state.trust === 3 ? 4 : 5;
    }
  }

  function showResult(grade, detail) {
    const total = state.grades.reduce((sum, value) => sum + points[value], 0);
    let panel = document.getElementById("survival-result");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "survival-result";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-live", "polite");
      document.querySelector(".game").appendChild(panel);
    }
    panel.replaceChildren();
    const english = currentLanguage === "en";
    const heading = document.createElement("h2");
    heading.textContent = state.trust >= 5
      ? "GAME OVER"
      : state.day >= 7
        ? (english ? "7-DAY RUN COMPLETE" : "7日間の活動終了")
        : "DAY " + state.day + " / DAILY REPORT";
    const summary = document.createElement("p");
    const englishDetails = {
      S: "All issues resolved; exited within the time limit.",
      A: "Exited within the time limit with unresolved issues.",
      B: "Exited after the time limit.",
      C: "Caught by the administrator."
    };
    summary.textContent = english
      ? englishDetails[grade] + " | Grade " + grade + " | Trust " + state.trust + " / 5"
      : detail + "｜評価 " + grade + "｜信頼度 " + state.trust + " / 5";
    const record = document.createElement("p");
    const weekdays = english
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["月", "火", "水", "木", "金", "土", "日"];
    const history = state.grades.map((value, index) =>
      weekdays[index] + (english ? ": " : "： ") + value
    ).join(english ? " | " : "　｜　");
    record.textContent = (english ? "WEEKLY RECORD: " : "週間記録：") + history +
      (state.day >= 7 && state.trust < 5
        ? (english
          ? " | TOTAL " + total + " / 28 | FINAL GRADE " + finalGrade(total)
          : "｜合計 " + total + " / 28点｜最終評価 " + finalGrade(total))
        : "");

    const next = document.createElement("button");
    next.type = "button";
    next.textContent = state.finished
      ? (currentLanguage === "en" ? "RETURN TO TITLE" : "タイトルへ戻る")
      : (currentLanguage === "en" ? "NEXT DAY" : "次の日へ");
    next.addEventListener("click", () => {
      panel.hidden = true;
      if (state.finished) {
        state.day = 1; state.trust = 3; state.grades = []; state.times = [];
        state.active = false; state.finished = false; state.dayRecorded = false;
        const status = document.getElementById("survival-status");
        if (status) status.remove();
        showTitle();
      } else {
        state.day++;
        state.dayRecorded = false;
        restartGame();
        // 次の日は活動内容を改めて選択してから開始する。
      }
    });
    panel.append(heading, summary, record);
    if (state.day >= 7 && state.trust < 5) {
      const final = document.createElement("p");
      final.className = "survival-final-grade";
      final.textContent = finalGrade(total);
      panel.append(final);
    }
    panel.append(next);
    panel.hidden = false;
    restartButton.hidden = true;
  }

  function updateStatus() {
    let status = document.getElementById("survival-status");
    if (!status) {
      status = document.createElement("div");
      status.id = "survival-status";
      const game = document.querySelector(".game");
      if (game) game.prepend(status);
    }
    const weekdays = currentLanguage === "en"
      ? ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]
      : ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"];
    status.textContent = "DAY " + state.day + " / 7　" + weekdays[state.day - 1] +
      (currentLanguage === "en" ? "　|　TRUST " : "　｜　信頼度 ") + state.trust + " / 5";
  }

  function start() {
    if (!state.active) {
      state.day = 1; state.trust = 3; state.grades = []; state.times = [];
      state.active = true; state.finished = false; state.dayRecorded = false;
    }
    updateStatus();
  }

  function record(grade, detail) {
    if (!state.active || state.finished || state.dayRecorded || state.grades.length >= 7) return;
    state.dayRecorded = true;
    state.grades.push(grade);
    state.times.push(Math.max(0, remainingSeconds));
    updateTrust(grade);
    if (state.day >= 7 || state.trust >= 5) state.finished = true;
    updateStatus();
    showResult(grade, detail);
  }

  function getState() {
    return { ...state, grades: [...state.grades], times: [...state.times] };
  }

  return { start, record, getState };
})();
