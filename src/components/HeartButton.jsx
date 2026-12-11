import { FaHeart, FaRegHeart } from "react-icons/fa";

const MyHeartButton = ({ isFavorite, onToggle, className }) => {
  let content;
  if (isFavorite) {
    content = <FaHeart className="fs-3" style={{ color: "#1e2a4a" }} />;
  } else {
    content = <FaRegHeart className="fs-3" style={{ color: "#1e2a4a" }} />;
  }

  return (
    <button
      type="button"
      className={`btn shadow-none border-0 p-0 ${className}`}
      onClick={onToggle}
    >
      {content}
    </button>
  );
};

export default MyHeartButton;
