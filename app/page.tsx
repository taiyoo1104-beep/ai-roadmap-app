import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      {/* 開発のテンションを上げるタイトル */}
      <h1 className="text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
        AI Roadmap Generator
      </h1>

      {/* publicに置いた透過アイコンのテスト */}
      <div className="relative group">
        {/* アイコンの後ろにぼんやり光るエフェクト（ネオン感） */}
        <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

        <div className="relative bg-[#00122a] p-12 rounded-full border border-white/10 shadow-2xl">
          <Image
            src="/step3-icon.png" // ファイル名は適宜変更してください
            alt="Icon Test"
            width={180}
            height={180}
            priority
          />
        </div>
      </div>

      <p className="mt-10 text-slate-400 text-sm tracking-widest uppercase">
        Ready to Build Your Path
      </p>
    </main>
  );
}
