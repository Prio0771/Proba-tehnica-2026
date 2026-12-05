import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import './App.css';
import SignUpPage from './pages/sign_up/SignUp.jsx';
import NavBar from './pages/nav/Nav.jsx';
import LogInPage from './pages/log-in/LogIn.jsx';
import ForgotPage from './pages/forgot/forgot.jsx';
import HomePage from './pages/home-page/home.jsx';

function App() {
  const [isLogged, setIsLogged] = useState(false);
  return (
    <BrowserRouter>
      <NavBar logged={isLogged} setLogged={setIsLogged}/>

      <Routes>
        <Route path="/" element={<HomePage logged={isLogged} />} />
        <Route path="/login" element={<LogInPage setLogged={setIsLogged}/>} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot" element={<ForgotPage />} />
        <Route path="/serach" element={<ForgotPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;