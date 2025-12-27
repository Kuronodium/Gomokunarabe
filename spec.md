# Codex指示書：五目並べプロジェクトのファイル構造・整理ルール（基本要件）

## 0. 目的（この指示書の守備範囲）

本プロジェクトは **五目並べ（Gomoku）** を最初のターゲットとして、

* 影響範囲の狭い編集（バイブコーディング前提）
* 後付けの演出（Effects）を入れやすい構造
* 将来的な囲碁/XGOへの拡張に耐える分離
  を実現する。

**この指示書では個別のゲームロジック実装はしない。**
Codexには「フォルダ構成」「ファイル雛形」「依存方向」「命名・整理ルール」「ドキュメント雛形」までを生成させる。

---

## 1. 採用する設計原則（必須）

### 1-1. レイヤー分離

以下の4レイヤーを混ぜない。

* **Domain**：ゲームの本質（ルール・盤面・判定）。UI/演出を一切知らない。
* **State**：現在のゲーム状態（手番・履歴・勝敗・盤面スナップショットなど）。
* **UI (Components/Presentation)**：表示と入力。判断しない（State/Selectorが作ったデータを受け取るだけ）。
* **Effects**：意味イベント（STONE_PLACEDなど）に反応して演出を再生。Domain/Stateを汚さない。

### 1-2. 依存方向（矢印の固定）

* Domain は **どこにも依存しない**（孤高）。
* State は Domain に依存してよい。
* UI は Domain/Stateに直接依存しないのが理想。最低限の ViewModel / Selector を経由。
* Effects は **イベント定義** と **UI側の演出資産** に依存してよいが、Domainの判断ロジックを書かない。

> 目的：演出追加でルールが壊れない。ルール変更で演出が連鎖爆発しない。

---

## 2. 生成するディレクトリ構造（Web/TypeScript前提）

Codexは以下の構造でプロジェクト雛形を作ること。

```
src/
├─ domain/                 # 純粋ロジック（UI/演出を知らない）
│  ├─ board.ts
│  ├─ rules.ts
│  ├─ types.ts
│  └─ index.ts
│
├─ state/                  # ゲーム状態（進行・履歴・派生情報）
│  ├─ gameState.ts
│  ├─ reducers.ts          # 任意（useReducer等なら）
│  ├─ selectors.ts
│  └─ index.ts
│
├─ events/                 # 意味イベント定義・型・発火/購読の薄い仕組み
│  ├─ gameEvents.ts
│  ├─ eventBus.ts
│  └─ index.ts
│
├─ components/             # 受動的UI（Propsで受けるだけ）
│  ├─ Board/
│  │  ├─ Board.tsx
│  │  ├─ Board.styles.ts
│  │  ├─ Board.types.ts
│  │  └─ index.ts
│  ├─ Stone/
│  │  ├─ Stone.tsx
│  │  ├─ Stone.styles.ts
│  │  ├─ Stone.anim.ts
│  │  ├─ Stone.types.ts
│  │  └─ index.ts
│  └─ UI/                  # 汎用UI（Button等）必要なら
│
├─ effects/                # 横断的演出（イベント中心）
│  ├─ stone/
│  │  ├─ placed.effect.ts
│  │  └─ index.ts
│  ├─ game/
│  │  ├─ won.effect.ts
│  │  └─ index.ts
│  └─ index.ts
│
├─ theme/                  # デザイントークン（色/モーション/音など）
│  ├─ colors.ts
│  ├─ motion.ts
│  ├─ sound.ts
│  └─ index.ts
│
├─ app/                    # 配線（ルーティング/画面/DI）
│  ├─ App.tsx
│  ├─ GameScreen.tsx
│  └─ index.ts
│
└─ main.tsx                # エントリ（環境に合わせて）

docs/
├─ GOMOKU_CONCEPT.md        # ルール・スコープ（禁じ手なし等）
├─ ARCHITECTURE.md          # 分離原則・依存方向
├─ CODING_GUIDELINES.md     # 命名/フォーマット/規約
├─ EVENTS.md                # 意味イベント一覧
└─ SCRAP.md                 # 思考の隔離室（捨て前提）
```

※ Unity版に移行する可能性があるため、**domain/** は極力UI非依存・純粋ロジックに寄せる。

---

## 3. ファイル分割ルール（必須）

### 3-1. コンポーネントは「フォルダ単位」で閉じる

* `components/X/` の中に `X.tsx`, `X.styles.ts`, `X.types.ts` を置く。
* 外部からは `components/X` の `index.ts` だけを参照させる（公開APIの一本化）。

### 3-2. Effectsは「出来事（イベント）中心」で分割

* 「Stoneの演出」ではなく「STONE_PLACEDの演出」という軸。
* 複数UIにまたがる・オンオフ・差し替えが想定されるものは `effects/` に置く。

### 3-3. 薄い index.ts を各フォルダに置く

* `index.ts` は re-export のみ。
* 外部に漏らすシンボルを最小化。

---

## 4. 意味イベント（イベント駆動）設計（雛形のみ）

Codexは `events/` を以下方針で実装する（軽量でよい）。

* `GameEvent` を discriminated union で定義
* `emit(event)` と `subscribe(type, handler)` を提供
* `unsubscribe` 可能

### 4-1. 初期イベント一覧（禁じ手なし五目並べ）

* `STONE_PLACED`：座標、プレイヤー、（任意で）連の情報
* `TURN_CHANGED`：次の手番
* `GAME_WON`：勝者、勝利ライン（5点の座標配列など）
* `GAME_RESET`

※ ここで重要なのは「イベントの意味を固定する」こと。演出は `effects/` に追い出す。

---

## 5. コーディング規約（最低限・必須）

### 5-1. 命名

* boolean：`isXxx`, `hasXxx`, `canXxx`
* 座標：`pos`（`{x,y}`）または `point`（`{row,col}`）で統一（どちらか一つに統一する）
* プレイヤー：`Player` を enum/union で統一（例：`'BLACK' | 'WHITE'`）

### 5-2. 禁止事項

* domain/ に UIフレームワーク依存（React, DOM 等）を書かない
* components/ で domain の判定をしない（合法手・勝利判定・状態更新など）
* effects/ にルール判定を書かない（イベントを解釈して演出するだけ）

### 5-3. 先頭コメント（全ファイル必須ではない。重要ファイルのみ推奨）

以下に該当するファイルには先頭に概要コメントを入れる。

* domain/ の主要ファイル
* events/ の主要ファイル
* state/ の中核（gameState / selectors）

テンプレ：

```
/**
 * @file <filename>
 * @summary 何をするファイルか（1行）
 *
 * Responsibilities:
 * - …
 *
 * Non-responsibilities:
 * - …
 *
 * Related:
 * - …
 */
```

---

## 6. ドキュメント要件（雛形生成）

Codexは `docs/` を生成し、各ファイルに最低限の目次とテンプレ本文を入れる。

### 6-1. GOMOKU_CONCEPT.md（例）

* ルール：禁じ手なし、勝利条件、盤サイズ（初期は15x15想定）
* スコープ：初期版でやらないこと（AI対戦、オンライン等）

### 6-2. ARCHITECTURE.md

* Domain/State/UI/Effects 分離
* 依存方向
* イベント駆動の理由

### 6-3. CODING_GUIDELINES.md

* 命名規約、禁止事項、index.ts方針、分割基準

### 6-4. EVENTS.md

* イベント一覧（type/payload/発火タイミング）

### 6-5. SCRAP.md

* 「捨てていい思考メモ」用（空でも可）

---

## 7. Codexへの具体的タスク（出力物）

Codexは以下を作成する。

1. 上記ディレクトリ構造の作成
2. 各ファイルの雛形（exportを含む。中身は最小限でOK）
3. `index.ts` のre-export整備
4. `docs/` 各mdのテンプレ本文

**非目標（このフェーズではやらない）**

* 五目並べの勝利判定ロジックの完成
* UIの完成度、演出の完成度
* テスト実装（雛形だけなら可）

---

## 8. 生成時の注意（バイブコーディング対応）

* 影響範囲を狭めるため、公開APIは `index.ts` に集約し、内部ファイルは直接importさせない。
* `effects/` はイベント購読をまとめる初期化関数（例：`registerEffects(bus, theme)`）を提供してもよい。
* 将来Unityへ移す可能性を考え、domain の型はフレームワーク非依存に寄せる。

---

## 9. 期待する完了状態（Definition of Done）

* フォルダとファイルが揃い、`docs/` が読めば構造が分かる状態
* 依存方向が守られている（domainが孤立）
* index.ts で外部公開点が整理されている
* イベント型が定義され、Effects追加の入口がある

以上。
