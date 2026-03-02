function MovieCard({ movie }) {
    const IMG = "https://image.tmdb.org/t/p/w500";
    return (
        <li className="group cursor-pointer">
            <div className="overflow-hidden rounded-lg">
                <img src={IMG + movie.poster_path}
                    alt={movie.title}
                    className="w-40 h-80  transition-transform duration-300 group-hover:scale-110"
                />
                 </div>
            <h3 className="mt-2 text-sm font-medium truncate">{movie.title}</h3>
            <p>Release Date: {movie.release_date}</p>
                <p>Rating: {movie.vote_average}</p>
        </li>
    );
}
export default MovieCard;