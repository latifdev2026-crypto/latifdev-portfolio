import React from "react";

const Input = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  error,
}) => {
  return (
    <div className="space-y-2 ">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="appearance-none w-full rounded-lg border border-gray-300
        px-3 py-2 sm:px-4 sm:py-2 outline-none text-[0.9rem] sm:text-sm
        transition focus:outline-none focus:border-indigo-500 focus:ring-2
         focus:ring-indigo-100"
      />
      {error && <p className="text-[0.8rem] sm:text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Input;
