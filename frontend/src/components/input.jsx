import "./input.css"
export default function InputBasic(props){
   const handleChange=(e)=>{
      setThing(e.target.value);
   }
    const{img,alt,text,setThing}=props;
 return(<div className="input-wrap">
    <img src={img} alt={alt}/>
      <input type="text" placeholder={text} onChange={handleChange}/>
 </div>)
}