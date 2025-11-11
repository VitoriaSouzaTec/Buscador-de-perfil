import "./App.css";
import { useState } from "react";
import logoGithub from "./assets/logo-github.png";
import { Search } from "lucide-react";

function App() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    if (!username) {
      setError("Digite um nome de usuário!");
      return;
    }
    setLoading(true);
    setError("");
    setUserData(null);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok)
        throw new Error(
          "Nenhum perfil foi encontrado com esse nome de usuário.\nTente novamente"
        );
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="relative min-h-screen flex items-center justify-center bg-[#0F0F0F] text-white overflow-hidden">

        <div className="absolute inset-0 z-0">

          <div className="absolute w-[600px] h-[400px] bg-[#005CFF] rounded-full blur-[250px] opacity-100 top-[-150px] right-[-200px]" />


          <div className="absolute w-[200px] h-[400px] bg-[#005CFF] rounded-full blur-[200px] opacity-100 bottom-[-100px] mb-60 left-[-150px]" />


          <div className="absolute top-5 left-20 w-[130px] h-[130px] opacity-[0.08] ">
            <div className="grid grid-cols-20 gap-4 space-x-2 ">
              {Array.from({ length: 289 }).map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-white" />
              ))}
            </div>
          </div>


          <div className="absolute bottom-[100px] left-[100px] w-20 h-20 border border-dashed border-[#005CFF]/30 rounded-lg" />
        </div>

        <div className="relative z-10 bg-black rounded-none md:rounded-lg shadow-2xl px-6 py-12 md:px-16 md:py-20 w-[90%] max-w-[1600px]  h-[80vh] flex flex-col items-center justify-center">
          <div className="flex flex-col items-center md:flex-row md:justify-around md:gap-4">
            <img
              src={logoGithub}
              alt="Logo GitHub"
              className="w-16 mb-2 md:w-18 md:mb-6"
            />
            <h1 className="font-nunito-sans text-4xl mb-4 text-white md:text-6xl md:mb-6" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Perfil <span className="font-bold">GitHub</span>
            </h1>
          </div>

          <div className="w-full flex justify-center mb-6 px-4">
            <div className="relative w-full max-w-[600px]"  >
              <input
                type="text"
                placeholder="Digite um usuário do GitHub"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full py-4 pr-14 pl-4 rounded-lg bg-white text-black placeholder-gray-700 font-semibold text-base md:text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-[#005CFF] transition-all "
                style={{ fontFamily: "'Nunito', sans-serif" }}
              />

              <button
                onClick={fetchUser}
                className="absolute right-0 top-0 bottom-0 bg-[#005CFF] text-white px-4 md:px-5 rounded-r-lg hover:bg-blue-700 transition-all flex items-center justify-center"
              >
                <Search size={24} className="md:size-7" />
              </button>
            </div>
          </div>

          {loading && <p className="text-gray-400">Carregando...</p>}

          {error && (
            <p className="bg-[#D9D9D9] w-full max-w-3xl p-4 rounded-md flex items-center justify-center text-red-500 whitespace-pre-line text-center">
              {error}
            </p>
          )}

          {userData && (
            <div className="bg-[#D9D9D9] p-4 md:p-8 rounded-xl shadow-lg text-center flex flex-col md:flex-row items-center md:items-center md:text-left gap-4 md:gap-6 max-w-3xl w-full">
              <img
                src={userData.avatar_url}
                alt="Foto de perfil"
                className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-[#005CFF] object-cover"
              />

              <div className="flex flex-col justify-center text-center md:text-left">
                <h2 className="text-xl md:text-2xl text-[#005CFF] font-bold mb-1 md:mb-2">
                  {userData.name || "Nome não disponível"}
                </h2>
                <p className="text-black text-base md:text-lg leading-relaxed max-w-md">
                  {userData.bio || "Este usuário não possui bio."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
