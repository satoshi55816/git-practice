import { Suspense } from "react";

type ApiResponse = {
  message: string;
};

async function ApiMessage() {
  const response = await fetch(
    `${process.env.API_URL}/hello`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("API通信に失敗しました");
  }

  const data: ApiResponse = await response.json();

  return <p>{data.message}</p>;
}

export default function Home() {
  return (
    <main>
      <h1>個人開発アプリ</h1>

      <Suspense fallback={<p>読み込み中...</p>}>
        <ApiMessage />
      </Suspense>
    </main>
  );
}
