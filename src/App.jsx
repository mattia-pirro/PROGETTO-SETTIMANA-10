import { BrowserRouter, Routes, Route } from "react-router";
import MyNavbar from "./components/Navbar";
import MyHome from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<MyHome />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
