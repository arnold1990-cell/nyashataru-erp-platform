import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { searchService } from "../../services/searchService";

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const { data = [], isFetching } = useQuery({
    queryKey: ["global-search", query],
    queryFn: () => searchService.search(query),
    enabled: query.trim().length > 1,
  });

  return (
    <div className="global-search">
      <Search size={19} />
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for a university, programme or country..." aria-label="Global search" />
      {query.length > 1 && (
        <div className="search-popover" role="listbox">
          {isFetching && <p>Searching...</p>}
          {!isFetching && data.length === 0 && <p>No matches found.</p>}
          {data.map((item) => (
            <Link key={`${item.type}-${item.id}`} to={item.path} onClick={() => setQuery("")}>
              <strong>{item.title}</strong>
              <span>{item.type} · {item.subtitle}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
