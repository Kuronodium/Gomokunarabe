# CODING_GUIDELINES

## 命名
- boolean: isXxx / hasXxx / canXxx
- 座標: pos または point で統一（実装では row/col を使用）
- プレイヤー: Player 型（'BLACK' | 'WHITE'）で統一

## 分割・公開方針
- components/X 配下に X.tsx, X.styles.ts, X.types.ts, index.ts を揃える。
- effects はイベント軸で分割し、register関数で購読をまとめる。
- 各フォルダに re-export 用の薄い index.ts を置き、外部は index 経由で参照。

## 禁止事項
- domain に UI/フレームワーク依存を持ち込まない。
- components で domain の判定ロジックを行わない。
- effects でルール判定を書かない（演出専用）。
