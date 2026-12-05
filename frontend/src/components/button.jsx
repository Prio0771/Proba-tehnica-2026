import "./button.css"
export  default function Button(props){
    const{text}=props;
    return(
       <div className="button-wrap">
            <button className="big-button">
                <p>{text}</p>
            </button>
    </div>
    )
}