import "./search.css";
import Video from "../../components/video";
import SearchImg from "../../assets/search.svg";
export default function SearchPage() {
  return (
    <div className="container">
      <div className="search-bar">
        <input placeholder="Search" />
        <img src={SearchImg}></img>
      </div>
      <div className="content-container">
        <div className="vloguri-container">
         <div className="top-container">
         <h2 className="title-wrap">Vloguri IT</h2>
         <button id="filter">Filters</button>
         </div>
          <div className="video-container">
            <Video />
            <Video />
            <Video />
            <Video />
            <Video />
            <Video/>
          </div>
          </div>
          <div className="liked-container">
              <h2 className="title-wrap">Most Liked</h2>
            <Video />
            <Video />
            <Video />
            <Video />
            <Video />
            <Video />
            <Video />
          </div>
        
      </div>
    </div>
  );
}
