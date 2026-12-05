"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sampleArticles, Article } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";

function SearchContent() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [items, setItems] = useState<Article[]>([]);

  useEffect(() => {
    const term = q.toLowerCase();

    setItems(
      sampleArticles().filter((a) =>
        [
          a.title_en,
          a.title_ha,
          a.title_ar,
          a.excerpt_en,
          a.category,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term)
      )
    );
  }, [q]);

  return (
    <main className="page-wrap">
      <h1 className="page-title">Search NexaSphere</h1>
      <input
        className="form-field"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search articles and topics..."
      />
      <p className="muted">{items.length} result(s)</p>
      <div className="article-grid">
        {items.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
      {!items.length && <p>No matching articles found. Try another keyword.</p>}
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<main className="page-wrap">Loading search...</main>}>
      <SearchContent />
    </Suspense>
  );
}

