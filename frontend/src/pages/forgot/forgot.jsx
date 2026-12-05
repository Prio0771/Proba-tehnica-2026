import "./forgot.css"
import InputBasic from "../../components/input"
import MailImg from "../../assets/mail.svg"
import Button from "../../components/button"
 export default function ForgotPage(){
    return(
      <div className="container">
    <div className="forgot-container">
           <h2 className="title-wrap">Bine ai revenit influencer IT!</h2>
           <div className="input-container">
           <InputBasic img={MailImg} alt={'E-mail icon'} text={'E-mail'}/>
           </div>
             
               <Button text={'Send'}/>
            
           
    </div>
    </div>)
 }