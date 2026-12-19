import { useState } from "react";

import { useDebounce } from "hooks/useDebounce";
import { useFetchMovies } from "hooks/useMoviesApi";
import useQueryParams from "hooks/useQueryParams";
import { filterNonNull } from "neetocist";
import { Search } from "neetoicons";
import { Input, NoData } from "neetoui";
import { isEmpty } from "ramda";
import { useHistory } from "react-router-dom";
import { buildUrl } from "utils/url";

import MovieCard from "./MovieCard";

import { EMPTY_SEARCH_MESSAGE, NO_MOVIES_ERROR } from "../commons/constants";
import PageLoader from "../commons/PageLoader";

const MovieList = () => {
  const history = useHistory();
  const queryParams = useQueryParams();
  const { searchTerm = "" } = queryParams;
  const [searchKey, setSearchKey] = useState(searchTerm);
  const { data = {}, isLoading } = useFetchMovies(searchTerm);
  const { Search: movies = [], Error: errorMessage } = data;

  const debounceFunc = useDebounce(value => {
    history.replace(
      buildUrl("/", filterNonNull({ searchTerm: value || null }))
    );
  });

  const handleChange = ({ target: { value } }) => {
    setSearchKey(value);
    debounceFunc(value);
  };

  if (isLoading) return <PageLoader />;

  return (
    <div className="mx-auto min-h-screen bg-[#f5f5f5] px-5 py-8">
      <div className="mx-auto mb-5 rounded-lg border border-[#ddd] bg-white">
        <Input
          placeholder="Search here"
          prefix={<Search />}
          type="search"
          value={searchKey}
          onChange={handleChange}
        />
      </div>
      {isEmpty(movies) ? (
        <NoData
          className="mt-24 flex justify-center text-lg italic text-gray-500"
          title={
            searchTerm ? errorMessage || NO_MOVIES_ERROR : EMPTY_SEARCH_MESSAGE
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {movies.map(movie => (
            <MovieCard key={movie.imdbID} {...movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;
