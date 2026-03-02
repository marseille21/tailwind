function Search({query, setquery, onSearch}) {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSearch(query);
            }}
        >
            <input
                type="text"
                placeholder="searchMovies..."
                value={query}
                onChange={(e) => setquery(e.target.value)}
            />
            <button type="submit">Search</button>
        </form>
    );
}
export default Search;