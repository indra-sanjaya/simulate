import { BrowserRouter, Routes, Route } from "react-router";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MyCoinsPage from "./pages/MyCoinsPage";
import MyCoinUpdate from "./pages/MyCoinUpdate";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />}></Route>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/my-coins" element={<MyCoinsPage />} />
          <Route path="/update-my-coin/:id" element={<MyCoinUpdate />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
