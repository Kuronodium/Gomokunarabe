# EVENTS

## GameEvent 一覧
- STONE_PLACED: position(row,col), player
- TURN_CHANGED: nextPlayer
- GAME_WON: winner, line(座標配列)
- GAME_RESET: payloadなし

## 発火タイミング例
- STONE_PLACED: UI が石を置く試行時に発火、Effectsでアニメ/サウンド。
- TURN_CHANGED: 手番が切り替わるたびに発火。
- GAME_WON: 勝利判定確定時に発火、演出で使う。
- GAME_RESET: リセット実行時に発火。

## 購読方法
- EventBus.subscribe(type, handler) で購読し、返り値の unsubscribe で解放。
