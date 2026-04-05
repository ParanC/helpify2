import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="bg-blue-600 text-white p-4 text-center text-2xl font-bold">
        HELPIFY
      </div>

      <div className="text-center mt-10">
        <h1 className="text-3xl font-bold">Find Trusted Helpers Near You</h1>
      </div>

      <div className="grid grid-cols-2 gap-4 p-6 mt-6">

        <div 
          onClick={() => navigate("/electrician")}
          className="bg-white p-4 rounded-xl shadow text-center cursor-pointer hover:bg-blue-100"
        >
          ⚡ Electrician
        </div>

        <div 
          onClick={() => navigate("/plumber")}
          className="bg-white p-4 rounded-xl shadow text-center cursor-pointer hover:bg-blue-100"
        >
          🚰 Plumber
        </div>

      </div>

    </div>
  );
}

export default Home;