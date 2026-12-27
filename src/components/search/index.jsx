export default function Search({ search, setSearch, handleSearch }) {
  function handleSubmit(event) {
    event.preventDefault();
    handleSearch();
  }

  return (
    <form className="search-engine" onSubmit={handleSubmit}>
      <input
        type="text"
        name="search"
        placeholder="Enter City Name"
        aria-label="City name"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
