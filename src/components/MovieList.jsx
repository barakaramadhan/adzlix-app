import { useEffect, useState } from "react";
import axios from "../Api/axios";

export default function MovieList({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const IMG_BASE = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(
          `${fetchUrl}&api_key=${import.meta.env.VITE_TMDB_KEY}`,
        );

        setMovies(request.data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    }

    fetchData();
  }, [fetchUrl]);

  return (
    <div className="text-white px-10 mb-8">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      {/* Container Scroll */}
      <div className="flex overflow-x-auto space-x-4 p-2 no-scrollbar">
        {movies.map((movie) => (
          <div className="relative group flex-shrink-0 ">
            <img
              key={movie.id}
              src={`${IMG_BASE}${movie.poster_path}`}
              alt={movie.title || movie.name}
              className="
              w-44
              flex-shrink-0
              rounded-lg
              shadow-xl
              cursor-pointer    
              transition-transform
              duration-300
              group-hover:scale-110
            "
            />

            <div className="absolute bottom-0 w-full bg-black/80 text-center py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg">
              <p className="text-sm font-semibold">⭐{movie.vote_average?.toFixed(1)}</p>
             <p className="text-xs text-gray-300">{movie.release_date || movie.first_air_date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
