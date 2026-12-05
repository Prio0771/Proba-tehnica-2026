import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign_up/SignUp.jsx'
import NavBar from './pages/nav/Nav.jsx'
import LogInPage from './pages/log-in/LogIn.jsx'
import ForgotPage from './pages/forgot/forgot.jsx'
function App() {


  return (
    
   
   <div className='container'>
       <NavBar/>
     <ForgotPage/>
   </div>

  )
}

export default App
