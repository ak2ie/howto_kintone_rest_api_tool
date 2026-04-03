# kintone REST API サンプルデータ登録

kintone REST API を使用して検索データを登録するプログラムです。

## セットアップ

```bash
npm install
```

## 環境変数の設定

`.env.example` をコピーして `.env` を作成し、値を設定してください。

```bash
cp .env.example .env
```


| 環境変数            | 説明         | 例                         |
| ------------------- | ------------ | -------------------------- |
| `KINTONE_BASE_URL`  | kintoneのURL | `https://xxxxx.cybozu.com` |
| `KINTONE_API_TOKEN` | APIトークン  |                            |
| `KINTONE_APP_ID`    | アプリID     | `1`                        |

対象のkintoneアプリトップページのURLが`https://abcd1234.cybozu.com/k/10`の場合、以下の通りとなります。
 - `KINTONE_BASE_URL`: `https://abcd1234.cybozu.com`
 - `KINTONE_APP_ID`: `10` 

## kintoneアプリのフィールド構成

kintoneアプリは次の項目があることを想定しています。

| 項目名     | フィールドコード | UI部品           | 備考           |
| ---------- | ---------------- | ---------------- | -------------- |
| タイトル   | title            | 1行テキスト      |                |
| 内容       | content          | テキストエリア   |                |
| 販売開始日 | sell_start_date  | 日付             |                |
| ステータス | status           | ラジオボタン     | 下書き、販売中 |
| 色         | color            | チェックボックス | 黒、白、赤、青 |

## 使い方

### テストデータの登録

レコードを登録するには次のコマンドを実行します。

```bash
npx tsx index.ts
```
