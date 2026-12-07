 import "./SignUp.css"

import InputBasic from "../../components/input"
import NameImg from "../../assets/fullname.svg"
import PhoneImg from "../../assets/phone.svg"
import MailImg from "../../assets/mail.svg"
import LockImg from "../../assets/lock.svg"
import Button from "../../components/button"
import { useState } from "react"

 export default function SignUpPage(){
  const [name,setName]=useState();
   const [password, setPassword] = useState();
   const server='http://localhost:3000'
async function handlesSignUp(nume,parola){
  const requestBody={
    name:nume,
    parola:parola
  }
const ceva=await fetch(server+'/user-post',{
  method:"POST",
  headers:{'content-type':'application/json'},
  body:JSON.stringify(requestBody)
})
console.log(nume+" "+parola);
}
    return(
     
      <div className="container">
    <div className="SignUp-container">
           <h2 className="title-wrap">Pregatit sa devii influencer IT?</h2>
           <div className="input-container">
           <InputBasic img={NameImg} alt={'person icon'} text={'Full name'} setThing={setName} />
           <InputBasic img={PhoneImg} alt={'phone'} text={'Telephone'}  />
           <InputBasic img={MailImg} alt={'E-mail icon'} text={'E-mail' } />
           <InputBasic img={LockImg} alt={'lock icon'} text={'Password'} setThing={setPassword}/>
           <InputBasic img={LockImg} alt={'lock icon'} text={'Confirm Password'} />
           </div>
             
               <Button text={'Sign Up'} onClick={()=>{handlesSignUp(name,password)
               
               }}/>
           
           
    </div>
    </div>)
 }  