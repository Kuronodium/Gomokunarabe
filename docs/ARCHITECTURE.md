# ARCHITECTURE

## レイヤー分離
- Domain: ルール・盤面操作のみ（UI/Eventを知らない）。
- State: 進行状態と履歴を保持（Domainに依存可）。
- UI: propsで受け取る受動的コンポーネント。可能な限り selector/ViewModel 経由。
- Effects: 意味イベントに反応して演出・サウンドを再生。判定ロジックは書かない。

## 依存方向
- Domain → (依存なし)
- State → Domain
- UI → State/Selectors（Domainへの直接依存は避ける）
- Effects → Events + UI資産（Domainロジック禁止）

## イベント駆動
- GameEvent を discriminated union で定義し、EventBus で pub/sub。
- STONE_PLACED / TURN_CHANGED / GAME_WON / GAME_RESET を基点に演出を追加。

## 配線
- app/ で EventBus と Effects を組み立て、UI と State をつなぐ。
- index.ts は各フォルダの公開面のみを re-export して漏れを防ぐ。
