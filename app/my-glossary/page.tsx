import type { Metadata } from "next";
import MyGlossaryView from "@/components/my-glossary/MyGlossaryView";

export const metadata: Metadata = {
  title: "マイ単語帳",
  description: "保存した用語を管理し、フラッシュカードで復習できます。",
};

export default function MyGlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-text-primary sm:text-3xl">
          📚 マイ単語帳
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          保存した用語の管理と、フラッシュカードによる復習ができます。データはこの端末に保存されます。
        </p>
      </header>
      <MyGlossaryView />
    </div>
  );
}
