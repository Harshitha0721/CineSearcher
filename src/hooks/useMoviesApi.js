import moviesApi from "apis/movies";
import { useQuery } from "react-query";

export const useFetchMovies = searchTerm =>
  useQuery({
    queryKey: ["movies", searchTerm],
    queryFn: () => moviesApi.fetchMovies({ searchTerm }),
    keepPreviousData: true,
    enabled: !!searchTerm,
  });

export const useShowMovieDetails = imdbID =>
  useQuery({
    queryKey: ["movies", imdbID],
    queryFn: () => moviesApi.showMovieDetails({ imdbID }),
    enabled: !!imdbID,
  });
