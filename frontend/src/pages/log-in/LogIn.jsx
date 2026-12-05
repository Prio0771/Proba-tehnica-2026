import "./LogIn.css"
import InputBasic from "../../components/input"
import { useNavigate } from "react-router-dom";
import MailImg from "../../assets/mail.svg"
import LockImg from "../../assets/lock.svg"
import Button from "../../components/button"
 export default function LogInPage(props){
   const {setLogged}=props;
   const navigate=useNavigate();
   const log=()=>{
setLogged(true);
navigate("/");
   }
    return(
      <div className="container">
    <div className="LogIn-container">
           <h2 className="title-wrap">Bine ai revenit influencer IT!</h2>
           <div className="input-container">
           <InputBasic img={MailImg} alt={'E-mail icon'} text={'E-mail'}/>
           <InputBasic img={LockImg} alt={'lock icon'} text={'Password'}/>
           </div>
             
               <Button onClick={log} text={'Log-In'}/>
            <p>Forgot password</p>
           <p>No account? Press here to sign up.</p>
           
    </div>
    </div>
    )
 }