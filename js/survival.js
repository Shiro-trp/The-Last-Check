"use strict";

/* ========================================
   ver.0.4.0 / 7日間サバイバル進行管理
======================================== */
const SurvivalProgress = (() => {
  const state = { day: 1, trust: 3, grades: [], times: [], weekSchedule: [], active: false, finished: false, gameOver: false, dayRecorded: false, historySaved: false };
  const HISTORY_KEY = "the-last-check-survival-history-v1";
  const HISTORY_LIMIT = 10;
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

  function readHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(item => item && Array.isArray(item.grades) && typeof item.total === "number").slice(0, HISTORY_LIMIT) : [];
    } catch (error) { return []; }
  }
  function saveCompletedRun() {
    if (!state.finished || state.historySaved) return;
    const total = state.grades.reduce((sum, value) => sum + (points[value] || 0), 0);
    const completedWeek = state.day >= 7 && !state.gameOver;
    const record = { date: new Date().toISOString(), grades: [...state.grades], times: [...state.times], total, trust: state.trust, result: state.gameOver ? "GAME OVER" : "COMPLETE", finalGrade: completedWeek ? finalGrade(total) : null };
    try {
      const history = readHistory();
      history.unshift(record);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, HISTORY_LIMIT)));
    } catch (error) { /* ストレージ非対応でもプレイを継続する。 */ }
    state.historySaved = true;
  }
  function renderHistory() {
    const container = document.getElementById("survival-record-history");
    if (!container) return;
    container.replaceChildren();
    const english = currentLanguage === "en";
    const history = readHistory();
    const heading = document.createElement("h2");
    heading.textContent = english ? "SURVIVAL RECORDS" : "サバイバル記録";
    container.append(heading);
    if (!history.length) {
      const empty = document.createElement("p");
      empty.className = "survival-record-empty";
      empty.textContent = english ? "No completed runs saved yet." : "保存されたプレイ記録はまだありません。";
      container.append(empty);
      return;
    }
    history.forEach(record => {
      const row = document.createElement("article");
      row.className = "survival-record-row";
      const date = document.createElement("time");
      const parsed = new Date(record.date);
      date.textContent = Number.isNaN(parsed.getTime()) ? (english ? "Unknown date" : "日時不明") : parsed.toLocaleString(english ? "en-US" : "ja-JP", { dateStyle: "short", timeStyle: "short" });
      const summary = document.createElement("strong");
      summary.textContent = record.finalGrade ? (english ? "7-DAY " : "7日間 ") + record.finalGrade : (record.result === "GAME OVER" ? (english ? "GAME OVER" : "ゲームオーバー") : (english ? "RUN ENDED" : "途中終了"));
      const detail = document.createElement("span");
      detail.textContent = (english ? "Score " : "得点 ") + record.total + " / 28　" + (english ? "Trust " : "信頼度 ") + record.trust + " / 5　" + record.grades.join("・");
      row.append(date, summary, detail);
      container.append(row);
    });
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function updateStatus() {
    let status = document.getElementById("survival-status");
    if (!status) {
      status = document.createElement("section");
      status.id = "survival-status";
      status.setAttribute("aria-label", currentLanguage === "en" ? "Survival progress" : "サバイバル進行状況");
      const game = document.querySelector(".game");
      if (game) game.prepend(status);
    }
    status.replaceChildren();

    const english = currentLanguage === "en";
    const weekdays = english
      ? ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
      : ["月", "火", "水", "木", "金", "土", "日"];

    const top = makeElement("div", "survival-status-top");
    const day = makeElement("div", "survival-day-label");
    day.append(
      makeElement("span", "survival-day-caption", english ? "DAY" : ""),
      makeElement("strong", "survival-day-number", String(state.day)),
      makeElement("span", "survival-day-total", english ? "/ 7" : "日目 / 全7日間")
    );
    const alertText = typeof timeLimitExceeded !== "undefined" && timeLimitExceeded
      ? (english ? " / ALERT 4" : " / 警戒4") : "";
    const trust = makeElement("div", "survival-trust",
      (english ? "TRUST " : "信頼度 ") + state.trust + " / 5" + alertText);
    top.append(day, trust);

    const track = makeElement("div", "survival-week-track");
    track.setAttribute("aria-label", english ? "Seven-day grade record" : "7日間の完退評価");
    for (let i = 0; i < 7; i++) {
      const item = makeElement("div", "survival-day-cell");
      if (i + 1 === state.day && !state.dayRecorded) item.classList.add("current");
      if (state.grades[i]) item.classList.add("recorded", "grade-" + state.grades[i].toLowerCase().replace("+", "plus").replace("-", "minus"));
      if (state.day > i + 1) item.classList.add("past");
      item.append(
        makeElement("span", "survival-cell-day", weekdays[i]),
        makeElement("strong", "survival-cell-grade", state.grades[i] || (i + 1 === state.day ? "●" : "—"))
      );
      track.append(item);
    }

    const latest = state.grades[state.day - 1];
    const evaluation = makeElement("div", "survival-current-evaluation");
    evaluation.append(
      makeElement("span", "survival-evaluation-caption", english ? "TODAY'S CLEAR GRADE" : "本日の完退評価"),
      makeElement("strong", latest ? "survival-evaluation-grade grade-" + latest.toLowerCase() : "survival-evaluation-pending",
        latest || (english ? "PENDING" : "未確定"))
    );
    status.append(top, track, evaluation);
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
    panel.className = "survival-result-overlay";
    const english = currentLanguage === "en";
    const isFinal = state.finished && state.day >= 7 && !state.gameOver;
    const isGameOver = state.gameOver;
    panel.className = "survival-result-overlay" + (isFinal ? " survival-final-ending" : isGameOver ? " survival-game-over" : "");

    const headingText = isGameOver
      ? (english ? "GAME OVER" : "ゲームオーバー")
      : isFinal
        ? (english ? "7-DAY RUN COMPLETE" : "7日間の活動終了")
        : (english ? "DAY " + state.day + " COMPLETE" : "第" + state.day + "日目 完退");

    const header = makeElement("div", "survival-result-header");
    header.append(
      makeElement("span", "survival-result-kicker", english ? "SURVIVAL REPORT / DAILY RECORD" : "SURVIVAL REPORT / 日次記録"),
      makeElement("h2", "survival-result-heading", headingText)
    );

    const gradePanel = makeElement("div", "survival-grade-reveal");
    gradePanel.append(
      makeElement("span", "survival-grade-caption", english ? "CLEAR EVALUATION" : "完退評価"),
      makeElement("strong", "survival-grade-value grade-" + grade.toLowerCase(), grade),
      makeElement("span", "survival-grade-subtitle",
        ({S: english ? "PERFECT CLEAR" : "不備なし・時間内完退",
          A: english ? "CLEAR WITH ISSUES" : "不備あり・時間内完退",
          B: english ? "TIME LIMIT EXCEEDED" : "時間超過後に完退",
          C: english ? "CAUGHT BY SECURITY" : "管理員さんに発見"} )[grade])
    );

    const trustLine = makeElement("p", "survival-result-detail",
      (english ? "TRUST LEVEL  " : "信頼度  ") + state.trust + " / 5");
    const explanation = makeElement("p", "survival-result-explanation");
    const englishDetails = {
      S: "All issues resolved; exited within the time limit.",
      A: "Exited within the time limit with unresolved issues.",
      B: "Exited after the time limit.",
      C: "Caught by the administrator."
    };
    explanation.textContent = english ? englishDetails[grade] : detail;

    const historyTitle = makeElement("h3", "survival-history-title", english ? "WEEKLY RECORD" : "週間完退記録");
    const weekdays = english
      ? ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
      : ["月", "火", "水", "木", "金", "土", "日"];
    const history = makeElement("div", "survival-result-history");
    for (let i = 0; i < 7; i++) {
      const item = makeElement("div", "survival-history-day" + (i + 1 === state.day ? " active" : ""));
      item.append(
        makeElement("span", "survival-history-weekday", weekdays[i]),
        makeElement("strong", state.grades[i] ? "grade-" + state.grades[i].toLowerCase() : "grade-empty", state.grades[i] || "—")
      );
      history.append(item);
    }

    panel.append(header, gradePanel, trustLine, explanation, historyTitle, history);

    if (isFinal) {
      const final = makeElement("div", "survival-final-summary");
      final.append(
        makeElement("span", "survival-final-caption", english ? "FINAL EVALUATION" : "7日間の最終評価"),
        makeElement("strong", "survival-final-grade", finalGrade(total)),
        makeElement("span", "survival-final-points", (english ? "TOTAL SCORE  " : "合計得点  ") + total + " / 28")
      );
      panel.append(final);
    }

    const next = makeElement("button", "survival-result-next",
      state.finished
        ? (english ? "RETURN TO TITLE" : "タイトルへ戻る")
        : (english ? "PROCEED TO NEXT DAY" : "翌日へ進む"));
    next.type = "button";
    next.disabled = true;
    next.setAttribute("aria-disabled", "true");
    next.addEventListener("click", () => {
      panel.hidden = true;
      if (state.finished) {
        state.day = 1; state.trust = 3; state.grades = []; state.times = []; state.weekSchedule = [];
        state.active = false; state.finished = false; state.gameOver = false; state.dayRecorded = false; state.historySaved = false;
        const status = document.getElementById("survival-status");
        if (status) status.remove();
        showTitle();
      } else {
        state.day++;
        state.dayRecorded = false;
        updateStatus();
        showDayIntro();
      }
    });
    panel.append(next);
    panel.hidden = false;
    restartButton.hidden = true;

    // 評価発表の演出が一通り終わってから次の日へ進める。
    window.setTimeout(() => {
      if (panel.isConnected && !panel.hidden) {
        next.disabled = false;
        next.removeAttribute("aria-disabled");
      }
    }, 1450);
  }


  function showDayIntro() {
    let panel = document.getElementById("survival-result");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "survival-result";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-live", "polite");
      document.querySelector(".game").appendChild(panel);
    }
    const english = currentLanguage === "en";

    // 初回開始でもイントロを表示できるよう、ゲーム画面を先に有効化する。
    activityScreen.style.display = "none";
    timerElement.hidden = true;
    document.body.classList.add("game-started");
    const dayNames = english
      ? ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"]
      : ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日", "土曜日", "日曜日"];

    panel.replaceChildren();
    panel.className = "survival-result-overlay survival-day-intro";
    panel.setAttribute("aria-label", english ? "New day briefing" : "翌日の開始");
    panel.append(
      makeElement("span", "survival-intro-kicker", english ? "A NEW DAY BEGINS" : "NEXT DAY / 新しい一日"),
      makeElement("h2", "survival-intro-day", (english ? "DAY " : "第") + state.day + (english ? " / 7" : "日目")),
      makeElement("p", "survival-intro-weekday", dayNames[state.day - 1]),
      makeElement("p", "survival-intro-message",
        english ? "A new school day is waiting. Prepare yourself and aim for a safe exit."
          : "新しい一日が始まる。今日の活動に備えて、無事の完退を目指そう。")
    );

    // 1日目は生成済みの1週間予定をまとめて公開し、以降は本日の予定を強調する。
    if (state.weekSchedule.length === 7) {
      const schedule = makeElement("section", "survival-week-schedule");
      schedule.append(
        makeElement("h3", "survival-schedule-heading",
          english ? "WEEKLY CLUB SCHEDULE" : "今週の部活動予定")
      );
      const list = makeElement("div", "survival-schedule-list");
      state.weekSchedule.forEach((activity, index) => {
        const row = makeElement("div", "survival-schedule-row" + (index + 1 === state.day ? " today" : ""));
        row.append(
          makeElement("span", "survival-schedule-day",
            english ? ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][index]
              : ["月", "火", "水", "木", "金", "土", "日"][index]),
          makeElement("strong", "survival-schedule-activity", getClubActivityLabel(activity, english))
        );
        list.append(row);
      });
      schedule.append(list);
      panel.append(schedule);
    }

    const start = makeElement("button", "survival-result-next survival-day-start",
      english ? "START DAY " + state.day : "第" + state.day + "日目を開始");
    start.type = "button";
    start.addEventListener("click", () => {
      panel.hidden = true;
      if (state.day === 1) {
        // 初日はタイトル画面で選んだ活動のまま開始する。
        beginSurvivalDay();
        return;
      }
      // 2日目以降は、その日の活動を選んでから開始する。
      activityScreen.style.display = "flex";
      timerElement.hidden = true;
      document.body.classList.remove("game-started");
    });
    panel.append(start);
    panel.hidden = false;
  }

  function beginSurvivalDay() {
    restartGame();
    resetAdministratorForNewDay();

    // restartGame() は通常の再プレイ用に活動選択画面を表示するため、
    // サバイバルの翌日開始では必ずゲーム画面へ切り替える。
    activityScreen.style.display = "none";

    room.hidden = false;
    hallwayScene.hidden = true;
    branchHallwayScene.hidden = true;
    staffEntranceScene.hidden = true;
    staffOfficeScene.hidden = true;

    randomizeIssues();
    cleanupInstrumentsButton.hidden = true;
    inspectButton.hidden = false;
    fixButton.hidden = true;
    renderRoom();
    updateAreaButtons();

    timerElement.hidden = false;
    determineEvents();
    updateTaskUI();
    document.body.classList.add("game-started");
    setMessage("initialMessage");
    startTimer();
    applyTeacherTalk();

    if (!todayEvents.teacherTalk) showKeyDutyNotice();
  }

  function start() {
    if (state.active) {
      // 2日目以降は活動選択後に同じ開始処理を呼び出す。
      beginSurvivalDay();
      return;
    }
    state.day = 1; state.trust = 3; state.grades = []; state.times = [];
    state.weekSchedule = createWeeklyActivitySchedule();
    state.active = true; state.finished = false; state.gameOver = false; state.dayRecorded = false; state.historySaved = false;
    updateStatus();
    showDayIntro();
  }

  function record(grade, detail, options = {}) {
    if (!state.active || state.finished || state.dayRecorded || state.grades.length >= 7) return;
    state.dayRecorded = true;
    state.grades.push(grade);
    state.times.push(Math.max(0, remainingSeconds));
    updateTrust(grade);
    state.gameOver = options.terminal === true || state.trust >= 5;
    if (state.day >= 7 || state.gameOver) state.finished = true;
    saveCompletedRun();
    updateStatus();
    showResult(grade, detail);
  }

  function refresh() {
    if (state.active) updateStatus();
    renderHistory();
  }

  function getTrustLevel() {
    return state.trust;
  }

  function getClubActivityForToday() {
    return state.weekSchedule[state.day - 1] || "normal";
  }

  function getState() {
    return { ...state, grades: [...state.grades], times: [...state.times] };
  }

  return { start, record, refresh, getState, getTrustLevel, getClubActivityForToday, renderHistory };
})();
