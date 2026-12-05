import "./Nav.css"
import Logo from "../../assets/logo.svg"
import { Link } from "react-router-dom";
export default function NavBar(props){
    const{logged,setLogged}=props;
    return (
        <div className="nav-container">
            <div id="Logo"> 
                <p>Vlog</p>
            <img src={Logo} alt="IT Logo"/>
            </div>
           
            <div>
                <Link to="/search"><p>Search</p></Link>
              {logged ? (
                <>
                <Link to="/profil"><p>Profil</p></Link>
                  <p onClick={() => setLogged(false)}>Logout</p>
                  </>
              )
              :(
                <>
          <Link to="/login">Log In</Link>
          <Link to="/signup">Sign Up</Link>
        </>
              )}
                  
                
            </div>
        </div>
    )
}