import { useMoviesApi } from "hooks/useMoviesApi";

import Header from "./Header";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const { data } = useMoviesApi();

  return (
    <div className="pt-7">
      <Header />
      <div className="grid grid-cols-4 gap-5 p-6">
        {data?.Search?.map(movie => (
          <MovieCard key={movie.imdbID} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
