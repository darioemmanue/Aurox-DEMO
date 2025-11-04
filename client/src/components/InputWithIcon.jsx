import React from "react";

export default function InputWithIcon({
  id,
  label,
  name,
  value,
  onChange,
  type = "text",
  icon: Icon,
  required = false,
  isSelect = false,
  options = [],
}) {
  const hasValue = value !== "" && value !== null && value !== undefined;

  return (
    <div className="relative w-full">
      {isSelect ? (
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className="peer w-full border border-gray-300 rounded-xl py-3 pl-12 pr-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 appearance-none"
        >
          <option value="" disabled hidden></option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-xl py-3 pl-12 pr-3 text-gray-900 placeholder-transparent focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
        />
      )}

      {Icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Icon className="w-5 h-5" />
        </div>
      )}

      <label
        htmlFor={id}
        className={`absolute left-12 text-gray-400 text-sm transition-all duration-200 ease-out
          ${
            hasValue
              ? "-top-2 text-indigo-600 text-sm"
              : "top-1/2 text-gray-400 text-base"
          } 
          peer-focus:-top-2 peer-focus:text-indigo-600 peer-focus:text-sm`}
      >
        {label}
      </label>
    </div>
  );
}
