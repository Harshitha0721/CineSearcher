import moviesApi from "apis/movies";
import { useQuery } from "react-query";

export const useMoviesApi = s =>
  useQuery({
    queryKey: ["movies"],
    queryFn: () => moviesApi.fetchMovies(s),
    keepPreviousData: true,
  });
