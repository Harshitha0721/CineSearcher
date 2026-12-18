import moviesApi from "apis/movies";
import { useQuery } from "react-query";

export const useMoviesApi = searchTerm =>
  useQuery({
    queryKey: ["movies", searchTerm],
    queryFn: () => moviesApi.fetchMovies({ searchTerm }),
    keepPreviousData: true,
  });
