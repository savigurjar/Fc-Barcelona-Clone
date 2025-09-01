import "../css/Center.css";
import mainimg from "../assets/mainimg.webp";

function Center() {
  return (
    <div className="center">
      <img src={mainimg} alt="Champions League kickoff" />
      <h2>Champions League Kick-offs Announce</h2>
      <p>First Team</p>
    </div>
  );
}

export default Center;
