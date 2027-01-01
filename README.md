# 音楽室からの完退 The Last Check

### Version: 0.5.1 (Development)

- Adds second- and third-floor classrooms with staircase navigation.
- Adds the third-floor access application and all-school inspection completion events.
- Seven-day survival mode with daily S/A/B/C evaluation and trust progression.
- Completed survival runs are stored locally (latest 10 records).
- Time-limit overrun starts a pursuit phase; escape through the staff entrance receives grade B.

## 日本語 / English

---

## 日本語

### ゲーム概要

『音楽室からの完退』は、放課後の学校を舞台にした、探索とシミュレーションの要素を組み合わせたゲームです。

プレイヤーは部活動終了後の音楽室から活動を開始します。日ごとの部活動内容は週予定に沿って自動的に決まり、設備の点検や片付けなど、完退に必要な作業を進めながら校内を探索します。

校内では、活動内容や行動、場所などに応じてさまざまなイベントが発生します。また、管理員さん（鬼）が校内を巡回しています。見つかると追いかけられ、捕まるとゲームオーバーになってしまいます。

必要な作業をすべて終え、管理員さんに捕まることなく玄関から学校を退出することが目標です。

本作は現在開発中のβ版です。

### 操作方法

- ◀ / ▶：キャラクターを左右に移動
- 調べる：近くの設備を調べ、不備を確認
- 不備を直す：見つけた不備を修正
- 廊下へ出る：教室から廊下へ移動
- 教室に入る：廊下から教室へ入る
- 階段①・階段②：近くで表示されるボタンから階を移動
- 玄関から完退する：玄関から学校を出る
- もう一度プレイ：ゲームを最初からやり直す

### イベントについて

ゲーム中には、活動内容や行動、場所などに応じてさまざまなイベントが発生します。

主なイベントは以下のとおりです。

- 合奏イベント：音楽室の復元作業が必要になります。
- 3階使用申請イベント：初めて3階へ移動したときに申請演出が発生します。
- 校内点検完了イベント：全フロアの設備不備を解消すると発生します。
- 先生の話イベント：発生すると制限時間が30〜60秒短縮されます。
- 鍵当番イベント：音楽室の施錠と職員室への鍵の返却が必要になります。

イベントによって通常の点検作業以外のタスクが発生することもあります。タスクパネルを確認し、必要な作業をすべて完了させましょう。

### ゲームモード

- サバイバルモード：月曜日から日曜日までの7日間をプレイします。
- スコアアタックモード：短時間での完退とタスク達成による高得点を目指すモードです。現在開発中です。

### 週間部活動予定・ランダムイベント

- ゲーム開始時に、合奏・雑談・パート練習・通常活動から7日分の予定がランダムに決まり、一覧で公開されます。
- 毎日の開始時に、当日の予定に応じて先生の話・鍵当番の発生確率が変化します。
- 基本確率は従来の設定を維持し、予定ごとの倍率を適用します（合奏：先生の話×2／鍵当番×0.5、雑談：両方×0.5、パート練習：先生の話×1／鍵当番×2、通常活動：両方×1）。
- その日のプレイヤーが選ぶ合奏・パート練習・個人練習は、従来どおりゲーム内の作業内容や鍵当番の基本確率に影響します。週間予定とは別の仕組みです。

### 7日間サバイバル

- 月曜日から日曜日まで、7日間の活動を行います。
- 毎日、合奏・パート練習・個人練習から活動を選択します。
- 1日の制限時間は5分です。時間切れ後も行動を続け、完退を目指せます。
- その日の結果はS・A・B・Cで評価され、信頼度に反映されます。
- 信頼度は1〜5の5段階で、初期値は3です。5になるとゲームオーバーです。
- 7日間を完走すると、各日の評価を合計した最終評価が表示されます。

### 日次評価

- S：不備を残さず、制限時間内に完退
- A：不備を残しているが、制限時間内に完退
- B：制限時間を超過した後に完退
- C：管理員さんに捕まる

### 最終評価

| 合計点 | 評価 |
|---:|:---|
| 28点 | S |
| 26〜27点 | A+ |
| 23〜25点 | A |
| 21〜22点 | A- |
| 18〜20点 | B+ |
| 14〜17点 | B |
| 11〜13点 | B- |
| 7〜10点 | C |

### ゲームオーバー条件

- 管理員さんに捕まると、その日の評価はCとなり、その時点でサバイバル挑戦はゲームオーバーになる。
- 日次結果によって信頼度が5に到達した場合もゲームオーバーになる。

時間切れだけではゲームオーバーになりません。制限時間終了後も完退を目指せます。

### 言語設定

タイトル画面の設定から、日本語と英語を切り替えられます。

---

## English

### Game Overview

The Last Check is a game that combines exploration and simulation, set in a school after club activities.

Players begin in the music room after their club activities. Daily club activities are determined automatically by the weekly schedule while players explore the school and complete the required tasks.

Various events occur depending on the selected activity, player actions, and location. Meanwhile, a school administrator patrols the premises. If spotted, the administrator will chase the player. Getting caught results in a game over.

The goal is to complete all required tasks and leave the school through the entrance without getting caught.

This game is currently in development as a beta version.

### Controls

- ◀ / ▶: Move the character left or right
- Inspect: Check nearby facilities for problems
- Fix: Repair any problems you find
- Exit to Hallway: Move from the classroom into the hallway
- Enter Classroom: Enter a classroom from the hallway
- Staircase 1 / 2: Use the nearby staircase buttons to change floors
- Leave School: Exit through the entrance
- Play Again: Restart the game

### Events

Various events occur depending on the selected activity, player actions, and location.

The main events include:

- Ensemble Event: Requires the player to restore the music room.
- Third-Floor Access Event: Plays when the player first reaches the third floor each day.
- School Inspection Complete Event: Plays after all equipment issues across the three floors have been fixed.
- Teacher Talk Event: Reduces the remaining time limit by 30–60 seconds.
- Key Duty Event: Requires the player to lock the music room and return the key to the staff office.

Some events introduce additional tasks beyond the regular facility inspections. Check the task panel and make sure all required tasks are completed.

### Game Modes

- Survival Mode: Play across seven days, from Monday through Sunday.
- Score Attack Mode: Aim for a high score by completing tasks and leaving quickly. This mode is currently in development.

### Weekly Club Schedule and Random Events

- At the start of a run, a seven-day schedule is randomly generated from Ensemble, Free Talk, Section Practice, and Regular Practice, then shown to the player.
- At the beginning of each day, the scheduled activity modifies the probability of Teacher Talk and Key Duty events.
- Existing base probabilities are retained and multiplied by the schedule modifier (Ensemble: Teacher Talk ×2 / Key Duty ×0.5; Free Talk: both ×0.5; Section Practice: Teacher Talk ×1 / Key Duty ×2; Regular Practice: both ×1).
- The player's daily choice of Ensemble, Section Practice, or Individual Practice remains separate and continues to affect gameplay tasks and the base Key Duty probability.

### 7-Day Survival Mode

- Play from Monday through Sunday for seven days.
- Choose Ensemble, Section Practice, or Individual Practice each day.
- Each day has a five-minute time limit. You can keep playing after time expires and still try to leave school.
- Each day receives a grade from S to C, which affects the trust level.
- Trust ranges from 1 to 5 and starts at 3. Reaching level 5 causes a game over.
- Completing all seven days displays a final grade based on the total daily score.

### Daily Grades

- S: Leave within the time limit without any remaining issues.
- A: Leave within the time limit with remaining issues.
- B: Leave after the time limit.
- C: Get caught by the administrator.

### Final Grade

| Total Score | Grade |
|---:|:---|
| 28 | S |
| 26–27 | A+ |
| 23–25 | A |
| 21–22 | A- |
| 18–20 | B+ |
| 14–17 | B |
| 11–13 | B- |
| 7–10 | C |

### Game Over Conditions

- Getting caught gives a C grade and immediately ends the current survival run.
- A daily result that raises the trust level to 5 also causes a game over.

The time limit expiring does not immediately end the game. You can continue trying to leave school.

### Language Settings

You can switch between Japanese and English from the settings menu on the title screen.

---

## バージョン情報 | Version Information

### ver.0.1 — Prototype

リリース日： 2026-10-23
ステータス： 開発中

実装済み機能

- タイトル画面・設定画面
- 日本語・英語の言語切り替え
- キャラクターの移動
- 校内マップの探索
- 設備の確認・不備の修正
- 3分間の制限時間
- 完退成功・時間切れによる完退失敗
- リスタート機能

### ver.0.2.0 — Administrator Update

リリース日：2026-10-26
ステータス：開発中

実装済み機能

- 管理員さん（鬼）の導入
- 管理員さんの巡回・追跡システム
- 捕まるとゲームオーバーになる機能
- ファイル構成の再編（css/・js/ フォルダの作成）
- その他、細かな修正

### ver.0.3.0 — Event & Activity Update

リリース日：2026-11-19
ステータス：開発中

実装済み機能

- 活動内容の選択機能（合奏・パート練習・個人練習）
- 活動内容に応じたゲーム内状況の変化
- イベントシステムの導入
- 場所や状況に応じたランダムイベント
- 校内マップの拡張（分岐廊下・職員室など）
- 鍵当番イベントと鍵返却ミニゲーム
- 作業タスクの管理機能
- 楽器の片付け・音楽室の復元
- ゲーム画面・操作性の改善
- その他、細かな修正
---

### ver.0.1 — Prototype

Release Date: October 23, 2026
Status: In Development

Implemented Features

- Title screen and settings menu
- Japanese and English language options
- Character movement
- School map exploration
- Facility inspection and repair
- 3-minute time limit
- Successful completion and timeout failure
- Restart functionality

### ver.0.2.0 — Administrator Update

Release Date: October 26, 2026
Status: In Development

Implemented Features

- Introduction of the administrator (enemy)
- Administrator patrol and chase system
- Game over when caught
- Reorganization of project files (creation of css/ and js/ directories)
- Various minor fixes

### ver.0.3.0 — Event & Activity Update

Release Date: November 19, 2026
Status: In Development

Implemented Features

- Activity selection (Ensemble, Section Practice, Individual Practice)
- Gameplay changes based on selected activities
- Introduction of the event system
- Random events based on location and situation
- Expanded school map (branch hallway, staff office, etc.)
- Key duty event and key return minigame
- Task management system
- Instrument cleanup and music room restoration
- Improvements to the game interface and controls
- Various minor fixes

---

### 開発状況 | Development Status

本作は ver.0.5.1 の開発中です。3階建て校舎の階移動不具合と旧活動選択画面の整理を進めています。

The game is currently in development for ver.0.5.1, focusing on floor-transition cleanup and removal of the legacy activity-selection screen.


## ver.0.4.0 survival mode details
- Trust rank adjusts administrator performance: vision range multipliers are 0.7 / 0.85 / 1.2 / 1.6 for ranks 1–4; movement speed is increased by 1.5× at rank 4.
- After the five-minute limit, the alert level becomes 4 and the corridor pursuit phase begins. The normal exit is locked; staff-entrance escape is the required route and is graded B.
- Up to 10 completed survival runs are saved locally in the browser.


### ver.0.5.1 — Floor transition and start flow cleanup

- Stair transitions clear stale classroom and administration-building scene state before rendering the destination floor.
- Removed the legacy per-day activity-selection screen. Daily club activities now follow the automatically generated weekly schedule.
- Updated the PWA cache version to v47.
