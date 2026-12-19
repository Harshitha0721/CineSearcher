import axios from "axios";

const fetchMovies = ({ searchTerm }) =>
  axios.get("http://www.omdbapi.com/", {
    params: { apikey: process.env.REACT_APP_OMDB_API_KEY, s: searchTerm },
  });

const showMovieDetails = ({ imdbID }) =>
  axios.get("https://www.omdbapi.com/", {
    params: { apikey: process.env.REACT_APP_OMDB_API_KEY, i: imdbID },
  });

const moviesApi = { fetchMovies, showMovieDetails };
export default moviesApi;
