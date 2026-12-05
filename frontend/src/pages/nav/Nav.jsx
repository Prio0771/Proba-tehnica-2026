import "./Nav.css"
import Logo from "../../assets/logo.svg"
export default function NavBar(props){
    const{text1,text2}=props;
    return (
        <div className="nav-container">
            <div id="Logo"> 
                <p>Vlog</p>
            <img src={Logo} alt="IT Logo"/>
            </div>
           
            <div>
                  <p>Search</p>
                  <p>{text1}</p>
                  <p>{text2}</p>
            </div>
        </div>
    )
}