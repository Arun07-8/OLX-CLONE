import React from "react";

const Input = ({ value, setInput, placeholder, id }) => {
  return (
    <div className="pt-2 w-full relative">
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => setInput(e.target.value)}
        placeholder=" "
        className="peer w-full border-2 border-black rounded-md p-3 outline-none"
      />

      <label
        htmlFor={id}
        className="
          absolute left-3 top-1 text-sm bg-white px-1
          transition-all duration-200
          peer-placeholder-shown:top-5
          peer-placeholder-shown:text-base
          peer-focus:top-1
          peer-focus:text-sm
        "
      >
        {placeholder}
      </label>
    </div>
  );
};

export default Input;
