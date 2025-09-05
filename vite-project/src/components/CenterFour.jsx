import "../css/CenterFour.css";
import first from "../assets/Fimg/first.png";
import second from "../assets/Fimg/second.png";
import ff from "../assets/Vimg/ff.png";
import ss from "../assets/Vimg/ss.png";
import vs from "../assets/Vimg/vii.png";

const arr = [
  {
    title: "FC Barcelona vs Valencia CF",
    fimg: first,
    vimg: ff,
    limg:vs,
    date: "Monday, September 15, 0:30 CET",
    competition: "La Liga",
    link: "#",
    ticket: true,
    bgColor: "red",
  },
  {
    title: "Newcastle United vs FC Barcelona",
    fimg: second,
    limg:vs,
    vimg: first,
    date: "Friday, September 19, 0:30 CET",
    competition: "UEFA Champions League",
    link: "#",
    ticket: false,
    bgColor: "blue",
  },
  {
    title: "FC Barcelona vs Getafe",
    fimg: first,
    limg:vs,
    vimg: ss,
    date: "Monday, September 22, 0:30 CET",
    competition: "La Liga",
    link: "#",
    ticket: true,
    bgColor: "red",
  },
];

function CenterFour() {
  return (
    <div className="card-container">
      {arr.map((item, index) => (
        <div key={index} className="match-card">
          <div className={`card-header ${item.bgColor}`}>
            <h2>{item.title}</h2>
            <div className="team-logos">
              <img src={item.fimg} alt="first team" />
              <img src={item.limg} alt="vs" className="lg" />
              <img src={item.vimg} alt="opponent" />
            </div>
          </div>

          <div className="card-body">
            <p className="date">{item.date}</p>
            <p className="competition">{item.competition}</p>
            <a href={item.link} className="match-link">Match Center</a>
            {item.ticket && <button className="ticket-btn">Tickets</button>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default CenterFour;
