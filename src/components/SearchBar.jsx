import { Search } from "lucide-react";
import { useEffect, useState } from "react";

function SearchBar({
  placeholder = "Busca laptops, celulares y accesorios...",
  initialValue = "",
  onSearch,
  autoSearch = false,
  debounceMs = 250,
  className = "",
}) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  function handleSubmit(event) {
    event.preventDefault();
    onSearch?.(value.trim());
  }

  useEffect(() => {
    if (!autoSearch) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      onSearch?.(value.trim());
    }, debounceMs);

    return () => window.clearTimeout(timeoutId);
  }, [autoSearch, debounceMs, onSearch, value]);

  return (
    <form
      onSubmit={handleSubmit}
      className={`group flex w-full items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 shadow-glow transition duration-300 focus-within:border-brand-300/60 focus-within:bg-white/10 ${className}`}
    >
      <Search className="h-4 w-4 text-slate-400 transition group-focus-within:text-brand-300" />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
      />
      <button
        type="submit"
        className="hidden rounded-full bg-brand-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
      >
        {autoSearch ? "Buscando..." : "Buscar"}
      </button>
    </form>
  );
}

export default SearchBar;
