 import "./SignUp.css"
import InputBasic from "../../components/input"
import NameImg from "../../assets/fullname.svg"
import PhoneImg from "../../assets/phone.svg"
import MailImg from "../../assets/mail.svg"
import LockImg from "../../assets/lock.svg"
import Button from "../../components/button"
 export default function SignUpPage(){
    return(
      <div className="container">
    <div className="SignUp-container">
           <h2 className="title-wrap">Pregatit sa devii influencer IT?</h2>
           <div className="input-container">
           <InputBasic img={NameImg} alt={'person icon'} text={'Full name'} />
           <InputBasic img={PhoneImg} alt={'phone'} text={'Telephone'}/>
           <InputBasic img={MailImg} alt={'E-mail icon'} text={'E-mail'}/>
           <InputBasic img={LockImg} alt={'lock icon'} text={'Password'}/>
           <InputBasic img={LockImg} alt={'lock icon'} text={'Confirm Password'}/>
           </div>
             
               <Button text={'Sign Up'}/>
           
           
    </div>
    </div>)
 }