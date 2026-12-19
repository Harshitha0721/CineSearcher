import { useState } from "react";

import { Button, Modal } from "neetoui";

import MovieDetailContainer from "../MovieList/MovieDetailContainer";

const ViewDetails = ({ imdbID }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        className="rounded p-2 font-bold text-[#4a90e2]"
        label="View details"
        onClick={() => setIsOpen(true)}
      />
      <Modal
        className="[--neeto-ui-modal-wrapper-max-width:900px] [--neeto-ui-modal-wrapper-width:90%]"
        isOpen={isOpen}
        size="large"
        onClose={() => setIsOpen(false)}
      >
        {isOpen && <MovieDetailContainer imdbID={imdbID} />}
      </Modal>
    </>
  );
};
export default ViewDetails;
