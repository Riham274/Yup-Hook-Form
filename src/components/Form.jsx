import { useState } from "react";

function Form() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateEmail = (value) => {
    if (!validEmail.test(value)) {
      setEmailError("Please enter a valid email");
    } else {
      setEmailError("");
    }
  };

  const validatePassword = (value) => {
    if (!/[A-Z]/.test(value)) {
      setPasswordError("Please enter one capital letter at least");
    } else if (!/[a-z]/.test(value)) {
      setPasswordError("Please enter one small letter at least");
    } else if (!/[0-9]/.test(value)) {
      setPasswordError("Please enter one digit at least");
    } else if (!/[^A-Za-z0-9]/.test(value)) {
      setPasswordError("Please enter one special character at least");
    } else if (value.length < 8) {
      setPasswordError("Password must be 8 characters at least");
    } else {
      setPasswordError("");
    }
  };

  const handleSubmit = () => {
    if (!emailError && !passwordError) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Sign In
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all 
                ${
                  emailError
                    ? "border-red-500 focus:ring-2 focus:ring-red-500"
                    : "border-grey-300 focus:ring-indigo-500 focus:border-indigo-500"
                }`}
              placeholder="your@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                validateEmail(e.target.value);
              }}
            />
            {emailError ? (
              <p className="text-red-500 text-sm mt-1">{emailError}</p>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all
                ${
                  passwordError
                    ? "border-red-500 focus:ring-2 focus:ring-red-500"
                    : "border-grey-300 focus:ring-indigo-500 focus:border-indigo-500"
                }`}
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                validatePassword(e.target.value);
              }}
            />
            {passwordError ? (
              <p className="text-red-500 text-sm mt-1">{passwordError}</p>
            ) : null}
          </div>

          <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
