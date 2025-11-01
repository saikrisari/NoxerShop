import { useState, useEffect } from "react";
import spriteUrl from "../../assets/sprite.svg";
import { fetchFilteredProducts } from "../../api/ProductsApi";
import type { Product } from "../../models/interfaces";
import PopularSearchPhrases from "../PopularSearchPhrases/PopularSearchPhrases";
import SearchResults from "../SearchResults/SearchResults";

interface SearchProps {
  onActiveChange?: (active: boolean) => void;
  onActiveProcess?: (active: boolean) => void;
  resetSearch?: number;
}

const Search = ({ onActiveChange, onActiveProcess, resetSearch }: SearchProps) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  const isActive = isFocused && query.trim() === "";
  const isProcess = query.trim() !== "";

  useEffect(() => {
    setQuery("");
    setResults([]);
    setIsFocused(false);
  }, [resetSearch]);

  useEffect(() => {
    onActiveChange?.(isFocused && query.trim() === "");
  }, [isFocused, query, onActiveChange]);

  useEffect(() => {
    onActiveProcess?.(query.trim() !== "");
  }, [isProcess, query, onActiveProcess]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    fetchFilteredProducts({ title: query }).then((res) => {
      setResults(res.products);
    });
  }, [query]);


  const filtered = results.filter((product) =>
    product.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
      <div
        className={`search ${isActive ? "search--active" : ""} ${
          isProcess ? "search--process" : ""
        }`}
      >
        <a className="search__link" href="#">
          Перейти
        </a>
        <svg className="search__icon" width="17" height="17">
          <use href={`${spriteUrl}#search`} />
        </svg>
        <input
          className="search__bar"
          type="search"
          name="search"
          placeholder="Найти товары"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        
        <PopularSearchPhrases onSelect={setQuery} />

        {filtered.length > 0 && <SearchResults products={filtered} />}
      </div>
  );
};

export default Search;
