import { useState } from "react";
import { FaSearch } from "react-icons/fa";
const Input = ({
  setCity,
  setCoordinates,
}: {
  setCity: any;
  setCoordinates: any;
}) => {
  const [value, setValue] = useState("");
  console.log(value);
  return (
    <div className="inp">
      <input
        type="text"
        placeholder="Search form"
        onChange={(e) => setValue(e.target.value)}
      />
      <FaSearch
        className="search"
        onClick={(e) => {
          setCity(value);
          setValue("");
        }}
      />
    </div>
  );
};

export default Input;
