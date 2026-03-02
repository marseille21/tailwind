import MovieCard from "./MovieCard";

function MovieList({ movies }) {
    if (!movies || movies.length === 0) {
        return <p>No movies found.</p>;
    }

  return (
    <ul className="grid grid-cols-1 sm:grid-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </ul>
  );
}

export default MovieList;