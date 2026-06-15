import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const Login = () => {
  const navigate = useNavigate();

  const [userId, setUserId] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("LOGIN START");

    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", {
        userId,
        password,
      });

      console.log("LOGIN SUCCESS:", res.data);

      const token = res.data?.data?.token;

      if (!token) {
        setError("Token not received");
        return;
      }

      localStorage.setItem("token", token);

      navigate("/dashboard");
    } catch (err: any) {
      console.log("LOGIN ERROR FULL:", err);

      const status = err?.response?.status;
      const message = err?.response?.data?.message;

      if (status === 401) {
        setError("Invalid User ID or Password");
      } else if (status === 400) {
        setError(message || "Bad request");
      } else {
        setError(message || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7FB]">
      
      {/* Left Side Image */}
      <div className="hidden lg:flex w-1/2 items-center justify-center p-10">
        <img
          src="/Login_Image.png"
          alt="Login Illustration"
          className="max-w-xl w-full object-contain"
        />
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6">
        <div className="bg-white w-full max-w-md p-8 rounded-3xl shadow-lg">
          
          {/* Logo */}
          <div className="mb-8">
            <img
              src="/company.jpg"
              alt="Company Logo"
              className="h-14 object-contain"
            />
          </div>

          <h2 className="text-2xl font-bold mb-2">Login</h2>

          <p className="text-sm text-gray-500 mb-8">
            Use your company provided login credentials
          </p>

          <form onSubmit={handleLogin}>
            
            {/* User ID */}
            <div className="mb-5">
              <label className="block mb-2 text-sm font-medium">
                User ID
              </label>

              <input
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block mb-2 text-sm font-medium">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-sm mb-4">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full text-white py-3 rounded-xl font-semibold ${
                loading
                  ? "bg-blue-400"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;