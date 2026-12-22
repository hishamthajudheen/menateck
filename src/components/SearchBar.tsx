"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export type Suggestion = { slug: string; name: string; category: string };

const DEBOUNCE_MS = 250;
const MAX_SUGGESTIONS = 6;

export default function SearchBar({ items }: { items: Suggestion[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const urlQ = params.get("q") ?? "";
  const listId = useId();

  const [value, setValue] = useState(urlQ);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [focused, setFocused] = useState(false);

  // Follow the URL when it changes from elsewhere (back button). Never while typing,
  // or a slow navigation from an earlier keystroke would overwrite what the user just typed.
  const [prevUrlQ, setPrevUrlQ] = useState(urlQ);
  if (urlQ !== prevUrlQ) {
    setPrevUrlQ(urlQ);
    if (!focused) setValue(urlQ);
  }

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return [];
    const hits = items.filter((i) => i.name.toLowerCase().includes(q));
    // Names that start with the query first.
    hits.sort((a, b) => Number(b.name.toLowerCase().startsWith(q)) - Number(a.name.toLowerCase().startsWith(q)));
    return hits.slice(0, MAX_SUGGESTIONS);
  }, [value, items]);

  function search(q: string) {
    const next = new URLSearchParams(params.toString());
    if (q.trim()) next.set("q", q.trim());
    else next.delete("q");
    const qs = next.toString();
    router.replace(qs ? `/catalogue?${qs}` : "/catalogue", { scroll: false });
  }

  // Debounce: wait until typing pauses before touching the URL (and so the results).
  useEffect(() => {
    if (value.trim() === urlQ) return;
    const t = setTimeout(() => search(value), DEBOUNCE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- search() only reads params/router, which change with urlQ
  }, [value, urlQ]);

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!suggestions.length) return;
      e.preventDefault();
      setOpen(true);
      const last = suggestions.length - 1;
      setActive((a) => (e.key === "ArrowDown" ? (a >= last ? 0 : a + 1) : a <= 0 ? last : a - 1));
    } else if (e.key === "Escape") {
      if (open) e.preventDefault(); // browsers clear a search field on Escape; here it only closes the suggestions
      setOpen(false);
      setActive(-1);
    } else if (e.key === "Enter" && open && active >= 0 && suggestions[active]) {
      e.preventDefault();
      router.push(`/catalogue/${suggestions[active].slug}`);
    }
  }

  return (
    <form
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        setOpen(false);
        search(value);
      }}
    >
      <label htmlFor="catalogue-search" className="sr-only">
        Search products
      </label>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
      <input
        id="catalogue-search"
        type="search"
        role="combobox"
        aria-expanded={open && suggestions.length > 0}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        placeholder="Search products, e.g. rice, cumin, dates"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => {
          setFocused(true);
          setOpen(true);
        }}
        onBlur={() => {
          setFocused(false);
          setOpen(false);
        }}
        onKeyDown={onKeyDown}
        className="h-14 w-full rounded-lg border border-maroon/30 bg-white ps-12 pe-12 text-base placeholder:text-muted/80 transition-colors duration-200 focus-visible:border-maroon [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            setValue("");
            setActive(-1);
          }}
          className="fade-in absolute end-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted transition-colors duration-200 hover:text-maroon"
        >
          <span className="sr-only">Clear search</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      )}
      <ul
        id={listId}
        role="listbox"
        aria-label="Suggestions"
        hidden={!open || suggestions.length === 0}
        className="pop-in absolute inset-x-0 top-full z-10 mt-1 overflow-hidden rounded-lg border border-maroon/20 bg-white py-1 shadow-[0_12px_28px_-12px_rgba(63,0,28,0.35)]"
      >
        {suggestions.map((s, i) => (
          <li
            key={s.slug}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === active}
            // mousedown (not click) fires before the input's blur closes the list.
            onMouseDown={(e) => {
              e.preventDefault();
              router.push(`/catalogue/${s.slug}`);
            }}
            onMouseEnter={() => setActive(i)}
            className={`flex cursor-pointer items-baseline justify-between gap-4 px-4 py-3 ${i === active ? "bg-sun/30" : ""}`}
          >
            <span className="font-semibold">{s.name}</span>
            <span className="text-sm text-muted">{s.category}</span>
          </li>
        ))}
      </ul>
    </form>
  );
}
