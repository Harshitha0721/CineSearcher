import { Typography } from "neetoui";

const MovieCard = ({ Poster, Title, Type, Year }) => (
  <div className="flex h-full flex-col gap-3 rounded-xl p-5 shadow-md">
    <img alt={Title} className="h-64 w-full object-contain" src={Poster} />
    <Typography weight="semibold">{Title}</Typography>
    <Typography className="text-sm text-gray-600">
      {Type} • {Year}
    </Typography>
  </div>
);

export default MovieCard;
