import { Routes, Route, useRoutes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import routes from "tempo-routes";
import Home from "./components/home";

function App() {
  return (
    <>
      {/* Tempo routes */}
      {import.meta.env.VITE_TEMPO && useRoutes(routes)}

      <Routes>
        <Route path="/" element={<Home />} />

        {/* Add this before any catchall route */}
        {import.meta.env.VITE_TEMPO && <Route path="/tempobook/*" />}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
