import React, { useRef } from "react";
import "../css/CenterThird.css";

import first from "../assets/third/first.webp";
import second from "../assets/third/second.webp";
import third from "../assets/third/thirdd.webp";
import fourth from "../assets/third/fouth.webp";
import fifth from "../assets/third/fifth.webp";
import sixth from "../assets/third/sixth.webp";
import seven from "../assets/third/seventh.webp";
import eight from "../assets/third/eight.webp";
import nine from "../assets/third/nine.webp";
import ten from "../assets/third/ten.webp";

const arr = [
  { cimg: first, line: "MEN'S FOOTBALL 25/26" },
  { cimg: second, line: "BARCA MUSEUM" },
  { cimg: third, line: "VIP HOSPITALITY" },
  { cimg: fourth, line: "BARCA TOURS 25/26" },
  { cimg: fifth, line: "BASKETBALL 25/26" },
  { cimg: sixth, line: "WOMEN'S FOOTBALL 25/26" },
  { cimg: seven, line: "FUTSAL 25/26" },
  { cimg: eight, line: "HANDBALL 25/26" },
  { cimg: nine, line: "ROLLER HOCKEY 25/26" },
  { cimg: ten, line: "BARCA ATHLETE 25/26" },
];

function CenterThird() {
  const containerRef = useRef(null);

  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div id="cthird">
      <button className="scroll-btn left" onClick={scrollLeft}>
        ‹
      </button>

      <div className="cards-container" ref={containerRef}>
        {arr.map((item, index) => (
          <div key={index} className="card1">
            <img src={item.cimg} alt={item.line} />
            <p>{item.line}</p>
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={scrollRight}>
        ›
      </button>
    </div>
  );
}

export default CenterThird;
