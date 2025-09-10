import { useState } from "react";
import { useAppContext } from "../../context/appContext";
import toast from "react-hot-toast";

const Login = () => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {axios, setToken} = useAppContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post('/api/admin/login', {email, password});

      if(data.success){
        setToken(data.token);
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = data.token;
        toast.success("Login successful!");
      }
      else{
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white border border-primary/20 shadow-md shadow-primary/10 rounded-2xl p-6">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">
            <span className="text-primary">Admin</span>{" "}
            <span className="text-black">Login</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Enter your credentials to access the admin panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-gray-700">
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input onChange={(e)=>setEmail(e.target.value)} value={email}
              type="email"
              required
              placeholder="your email id"
              className="w-full px-3 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-primary placeholder-gray-400 text-sm"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input onChange={(e)=>setPassword(e.target.value)} value={password}
              type="password"
              required
              placeholder="your password"
              className="w-full px-3 py-2 border-b-2 border-gray-300 focus:outline-none focus:border-primary placeholder-gray-400 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
