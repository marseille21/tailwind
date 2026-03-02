 import { useState } from "react";

function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "6868f02b5d129576724f84e1a34810bf"; // replace with TMDb key
  const IMG = `https://image.tmdb.org/t/p/w500`;

    const fetchMovies = async (query) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
            );

            if (!response.ok) throw new Error("Failed to fetch movies");
            const data = await response.json();
            setMovies(data.results || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

  return { movies, loading, error, fetchMovies, IMG };
}

export default useMovies;