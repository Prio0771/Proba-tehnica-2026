import "./input.css"
export default function InputBasic(props){
    const{img,alt,text}=props;
 return(<div className="input-wrap">
    <img src={img} alt={alt}/>
      <input type="text" placeHolder={text}></input>
 </div>)
}