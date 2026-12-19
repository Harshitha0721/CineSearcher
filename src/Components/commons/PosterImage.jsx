import { useState } from "react";

const PosterImage = ({ Poster, Title, classname = "h-64 object-contain" }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showFallback = Poster === "N/A" || imgFailed;

  if (showFallback) {
    return (
      <div className="flex h-64 w-full items-center justify-center bg-purple-200 text-center text-xl font-bold italic">
        {Title}
      </div>
    );
  }

  return (
    <img
      alt={Title}
      className={`w-full ${classname}`}
      src={Poster}
      onError={() => setImgFailed(true)}
    />
  );
};

export default PosterImage;
