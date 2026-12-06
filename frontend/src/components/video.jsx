import "./video.css"
import Play from "../assets/play.svg"
import {Link} from "react-router-dom"
export default function Video(props){
    const {title,likes,views,tags}=props;
    return(
        <div className="video-card">
           <Link to="/video">
          <div className="video">
             <img src={Play}></img>
          </div>
          </Link>
        </div>
    )
}
