import "./search.css"
import Video from "../../components/video"
import SearchImg from "../../assets/search.svg"
export default function SearchPage(){
    return(
       
            <div className="container">
           <div className="search-bar">
            <input placeholder="Search"/>
            <img src={SearchImg} ></img>
           </div>
           <div className="search-container">
             <div className="video-container">   
                <Video />
                <Video />
                <Video />
                <Video />
                <Video />
             </div>
             <div className="liked-container">
                b
                <Video />
                <Video />
                <Video />
                <Video />
                <Video />
                <Video /> 
             </div>
             </div>
             </div>
    )
}