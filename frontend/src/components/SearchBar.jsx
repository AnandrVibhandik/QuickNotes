const TAGS = ['all', 'general', 'work', 'personal', 'idea'];

export default function SearchBar({ query, onQueryChange, activeTag, onTagChange }) {
  return (
    <div className="toolbar">
      <div className="search-tab">
        <input
          type="text"
          placeholder="Type to filter notes instantly…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label="Search notes"
        />
      </div>
      <div className="tag-filters">
        {TAGS.map((tag) => (
          <button
            key={tag}
            className={`tag-chip ${activeTag === tag ? 'active' : ''}`}
            onClick={() => onTagChange(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
