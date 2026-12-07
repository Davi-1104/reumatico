const SearchBar = ({ searchQuery, onSearchChange, onClearSearch }) => {
  return (
    <div className="w-full mt-4 relative flex items-center">
      <input
        type="text"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="🔍 Search patient by name..."
        aria-label="Search patient by name"
        className="w-full px-4 py-2 pr-9 text-sm bg-white border border-black rounded-2xl outline-none"
      />

      {searchQuery && (
        <button
          type="button"
          onClick={onClearSearch}
          aria-label="Clear search"
          className="absolute right-3 text-xs font-bold text-gray-500 hover:text-black cursor-pointer"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
