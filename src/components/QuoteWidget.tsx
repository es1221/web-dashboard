"use client";

import { useState, useEffect } from "react";
import { QuoteData } from "@/types";

export default function QuoteWidget() {
  const [quote, setQuote] = useState<QuoteData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchQuote() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/quotes");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to fetch quote");
        setQuote(null);
      } else {
        setQuote(data);
      }
    } catch {
      setError("Network error — please try again");
      setQuote(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="bg-gradient-to-br from-violet-500 to-indigo-600 rounded-2xl shadow-sm p-6 flex flex-col gap-4 text-white">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold opacity-90">Daily Quote</h2>
        <button
          onClick={fetchQuote}
          disabled={loading}
          className="text-xs px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? "Loading..." : "New Quote"}
        </button>
      </div>

      {loading && (
        <div className="flex flex-col gap-3 animate-pulse">
          <div className="h-4 w-full bg-white/20 rounded" />
          <div className="h-4 w-4/5 bg-white/20 rounded" />
          <div className="h-4 w-3/5 bg-white/20 rounded" />
          <div className="h-3 w-1/3 bg-white/20 rounded mt-2" />
        </div>
      )}

      {error && !loading && (
        <div className="text-sm bg-white/20 rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      {quote && !loading && (
        <div className="flex flex-col gap-3 flex-1">
          <blockquote className="text-base leading-relaxed opacity-95 flex-1">
            &ldquo;{quote.content}&rdquo;
          </blockquote>
          <cite className="text-sm opacity-75 not-italic font-medium">
            — {quote.author}
          </cite>
        </div>
      )}
    </div>
  );
}
