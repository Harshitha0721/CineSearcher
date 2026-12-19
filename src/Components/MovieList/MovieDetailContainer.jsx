import { useShowMovieDetails } from "hooks/useMoviesApi";
import { Typography } from "neetoui";

import PageLoader from "../commons/PageLoader";
import PosterImage from "../commons/PosterImage";

const MovieDetailContainer = ({ imdbID }) => {
  const { data = {}, isLoading } = useShowMovieDetails(imdbID);
  if (isLoading) return <PageLoader />;
  const {
    Title,
    Year,
    Genre = "N/A",
    Runtime,
    BoxOffice,
    Director,
    Actors,
    Plot,
    Poster,
    Language,
    Rated,
  } = data;
  const genres = Genre === "N/A" ? [] : Genre.split(", ");

  return (
    <div className="flex flex-col gap-4 p-6">
      <Typography className="text-4xl font-bold">{Title}</Typography>
      <div className="flex flex-wrap gap-2">
        {genres.map(genre => (
          <span className="rounded-full bg-gray-200 px-2 py-1 " key={genre}>
            {genre}
          </span>
        ))}
      </div>
      <div className="flex gap-6">
        <div className="w-1/3 shrink-0">
          <PosterImage
            {...{ Poster, Title }}
            className="h-full object-contain"
          />
        </div>
        <div className="flex w-2/3 flex-col justify-between">
          <Typography className="italic text-gray-800">{Plot}</Typography>
          <Typography>
            <strong>Director:</strong> {Director}
          </Typography>
          <Typography>
            <strong>Actors:</strong> {Actors}
          </Typography>
          <Typography>
            <strong>Box Office:</strong> {BoxOffice}
          </Typography>
          <Typography>
            <strong>Year:</strong> {Year}
          </Typography>
          <Typography>
            <strong>RunTime:</strong> {Runtime}
          </Typography>
          <Typography>
            <strong>Language:</strong> {Language}
          </Typography>
          <Typography>
            <strong>Rated:</strong> {Rated}
          </Typography>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailContainer;
