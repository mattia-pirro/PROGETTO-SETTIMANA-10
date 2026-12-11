import { BrowserRouter, Routes, Route } from "react-router";
import MyNavbar from "./components/Navbar";
import MyHome from "./pages/Home";
import MyMeteo from "./pages/Meteo";
import MyNotFound from "./components/NotFound";

function App() {
  return (
    <BrowserRouter>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<MyHome />} />
        <Route path="/meteo" element={<MyMeteo />} />
        <Route path="/meteo/not-found" element={<MyNotFound />} />
        <Route path="/meteo/:cityId" element={<MyMeteo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
