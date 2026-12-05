import "./button.css"
export  default function Button(props){
    const{text,onClick}=props;
    return(
       <div className="button-wrap">
            <button onClick={onClick} className="big-button">
                <p>{text}</p>
            </button>
    </div>
    )
}