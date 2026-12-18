import { useState } from "react";

import { Typography } from "neetoui";

import ViewDetails from "../commons/ViewDetails";

const MovieCard = ({ Poster, Title, Type, Year }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showFallback = Poster === "N/A" || imgFailed;

  return (
    <div className="flex h-full flex-col gap-3 rounded-xl bg-white p-5 shadow-md">
      {showFallback ? (
        <div className="flex h-64 w-full items-center justify-center bg-purple-200 text-center text-xl font-bold italic">
          {Title}
        </div>
      ) : (
        <img
          alt={Title}
          className="h-64 w-full object-contain"
          src={Poster}
          onError={() => setImgFailed(true)}
        />
      )}
      <Typography weight="semibold">{Title}</Typography>
      <Typography className="text-sm text-gray-600">
        {Type} • {Year}
      </Typography>
      <ViewDetails />
    </div>
  );
};
export default MovieCard;
