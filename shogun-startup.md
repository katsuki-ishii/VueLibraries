# Multi-Agent Shogun 起動方法

## エイリアス一覧

`~/.bashrc` に登録済みのショートカットコマンド：

| コマンド | やること |
|---|---|
| `csst` | shogunを起動（cd + ./shutsujin_departure.sh を一発実行） |
| `css` | 将軍セッションに接続 |
| `csm` | 家老・足軽セッションに接続 |

## 使い方

### 1. 起動

```bash
csst
```

### 2. 接続

別ターミナルを開いて：

```bash
css    # 将軍セッションに接続
csm    # マルチエージェントセッションに接続
```

> エイリアスが効かない場合は `source ~/.bashrc` を実行
