import "./home.css";
export default function HomePage(props) {
    const{logged}=props;
  return (
    <div className="home-container">
      <div id="Bara">
        {logged ? (
        <h2 className="title-wrap">
        Ai intrat în cont! Hatz cu vlog
        </h2>) :(
            <h2 className="title-wrap">
          Bine ai venit la platforma de vloguri a departamentului de IT!
        </h2>)}
        
      </div>
      <footer>
      
      </footer>
    </div>
  );
}
