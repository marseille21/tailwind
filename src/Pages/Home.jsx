import { useState } from "react";   
import useMovies from "../Hooks/UseMovies";
import Loader from "../components/Loader";
import Error from "../components/Error";
import MovieList from "../components/Movielist";
function Home() {
    const [query, setQuery] = useState("");
    const { movies, loading, error, fetchMovies } = useMovies();

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchMovies(query);
    }
    return (
        
        <div className="p-4  text-center">
            <h1 className="text-3xl font-bold text-shadow-gray-500 mb-8">Movie Search</h1>
            <form onSubmit={handleSubmit} className="flex justify-center mt-8">
            <input
                    type="text"
                    placeholder="search movies"
                    className="bg-gray-700 w-100 py-2 px-4 rounded-l-lg text-1xl focus:outline-none focusring-2 focus:ring-blue-500"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                />
            
                <button onClick={() => fetchMovies(query)} className="px-6 py-3 bg-red-200 text-white font-simebold rounded-r-xl hover:bg-red-500 transition duration-200">Search</button>
            </form>
            
                
        
            {loading && <Loader />}
            {error && <Error message={error} />}
            {!loading && !error && <MovieList movies={movies} />}
        </div>
)
}
export default Home;