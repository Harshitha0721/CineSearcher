import axios from "axios";

const fetchMovies = ({ s }) =>
  axios.get("http://www.omdbapi.com/", {
    params: { apikey: process.env.REACT_APP_OMDB_API_KEY, s },
  });

const moviesApi = { fetchMovies };
export default moviesApi;
