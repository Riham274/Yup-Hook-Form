function InputField({ label, type, placeholder, register, error }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        className={`w-full px-4 py-2 border rounded-lg outline-none transition-all 
          ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-500"
              : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
          }`}
        placeholder={placeholder}
        {...register}
      />
      {error && <p className="text-red-500 text-sm mt-1">{error.message}</p>}
    </div>
  );
}

export default InputField;