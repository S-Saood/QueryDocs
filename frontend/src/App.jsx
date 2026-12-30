
import { useState } from "react";
import Home from "./pages/Home.jsx"
import Chat from "./pages/Chat.jsx"
import Sidebar from "./components/Sidebar.jsx"

export default function App() {
  const [page, setPage] = useState("home");
  
  

  return (
    <div className="min-h-screen bg-[#FAF9F2] text-[#172B24] flex">
      <Sidebar setPage={setPage} />

      {/* Main */}
      <main className="flex-1 p-5 md:p-10">
        { }
        
         {page === "home" && <Home />}

        {page === "chat" && <Chat />}

      </main>
    </div>
  );
}
