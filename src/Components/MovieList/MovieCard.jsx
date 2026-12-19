import { Typography } from "neetoui";

import PosterImage from "../commons/PosterImage";
import ViewDetails from "../commons/ViewDetails";

const MovieCard = ({ Poster, Title, Type, Year, imdbID }) => (
  <div className="flex h-full flex-col gap-3 rounded-xl bg-white p-5 shadow-md">
    <PosterImage {...{ Poster, Title }} />
    <Typography weight="semibold">{Title}</Typography>
    <Typography className="text-sm text-gray-600">
      {Type} • {Year}
    </Typography>
    <ViewDetails imdbID={imdbID} />
  </div>
);
export default MovieCard;
