import dotenv from "dotenv";
dotenv.config();

const KINTONE_BASE_URL = process.env.KINTONE_BASE_URL;
const KINTONE_API_TOKEN = process.env.KINTONE_API_TOKEN;
const KINTONE_APP_ID = process.env.KINTONE_APP_ID;

if (!KINTONE_BASE_URL || !KINTONE_API_TOKEN || !KINTONE_APP_ID) {
  console.error(
    "環境変数 KINTONE_BASE_URL, KINTONE_API_TOKEN, KINTONE_APP_ID を設定してください",
  );
  process.exit(1);
}

// 取得クエリの条件にヒットするデータと、ヒットしないデータの両方を用意
const records = [
  // --- クエリにヒットするデータ ---
  // 条件1: title like "テスト"
  {
    title: "テスト商品A",
    content: "商品Aの説明",
    sell_start_date: "2025-01-15",
    status: "販売中",
    color: ["黒", "白"],
  },
  {
    title: "テスト商品B",
    content: "商品Bの説明",
    sell_start_date: "2025-02-01",
    status: "下書き",
    color: ["赤"],
  },
  {
    title: "新商品テスト",
    content: "新商品の説明",
    sell_start_date: "2025-03-10",
    status: "販売中",
    color: ["青", "黒"],
  },
  {
    title: "テスト用サンプル",
    content: "サンプル説明",
    sell_start_date: "2025-04-20",
    status: "販売中",
    color: ["白"],
  },
  {
    title: "テスト商品C",
    content: "商品Cの説明",
    sell_start_date: "2025-05-05",
    status: "下書き",
    color: ["赤", "青"],
  },
  // 条件2: title in ("test", "example") and content like "テスト"
  {
    title: "test",
    content: "これはテストデータです",
    sell_start_date: "2025-01-20",
    status: "販売中",
    color: ["黒"],
  },
  {
    title: "example",
    content: "テスト用のサンプルデータ",
    sell_start_date: "2025-02-15",
    status: "販売中",
    color: ["白", "赤"],
  },
  {
    title: "test",
    content: "テスト確認用",
    sell_start_date: "2025-06-01",
    status: "下書き",
    color: ["青"],
  },

  // --- クエリにヒットしないデータ ---
  // titleに「テスト」を含まず、title が "test"/"example" でもない
  {
    title: "通常商品",
    content: "通常の商品です",
    sell_start_date: "2025-01-01",
    status: "販売中",
    color: ["黒", "白"],
  },
  // title が "test" だが content に「テスト」を含まない
  {
    title: "test",
    content: "This is a sample",
    sell_start_date: "2025-03-01",
    status: "下書き",
    color: ["赤"],
  },
  // title が "example" だが content に「テスト」を含まない
  {
    title: "example",
    content: "Sample data",
    sell_start_date: "2025-04-01",
    status: "販売中",
    color: ["青"],
  },
  {
    title: "普通の商品",
    content: "テストではない商品",
    sell_start_date: "2025-07-01",
    status: "販売中",
    color: ["白"],
  },
];

async function seedRecords(): Promise<void> {
  const url = `${KINTONE_BASE_URL}/k/v1/records.json`;

  const body = {
    app: KINTONE_APP_ID,
    records: records.map((r) => ({
      title: { value: r.title },
      content: { value: r.content },
      sell_start_date: { value: r.sell_start_date },
      status: { value: r.status },
      color: { value: r.color },
    })),
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "X-Cybozu-API-Token": KINTONE_API_TOKEN!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`APIエラー (${response.status}):`, errorBody);
    process.exit(1);
  }

  const data = await response.json();
  console.log(`${data.ids.length} 件のレコードを登録しました`);
  console.log("登録されたレコードID:", data.ids.join(", "));
}

seedRecords();
