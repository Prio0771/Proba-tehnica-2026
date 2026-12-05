import "./LogIn.css"
import InputBasic from "../../components/input"
import MailImg from "../../assets/mail.svg"
import LockImg from "../../assets/lock.svg"
import Button from "../../components/button"
 export default function LogInPage(){
    return(<div className="LogIn-container">
           <h2 className="title-wrap">Bine ai revenit influencer IT!</h2>
           <div className="input-container">
           <InputBasic img={MailImg} alt={'E-mail icon'} text={'E-mail'}/>
           <InputBasic img={LockImg} alt={'lock icon'} text={'Password'}/>
           </div>
             
               <Button text={'Log-In'}/>
            <p>Forgot password</p>
           <p>No account? Press here to sign up.</p>
           
    </div>)
 }