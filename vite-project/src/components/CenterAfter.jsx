import React from "react";
import highimg from "../assets/highimg.webp";
import highimg2 from "../assets/highimg2.webp";
import highimg3 from "../assets/highimg3.webp";
import "../css/CenterAfter.css"

function CenterAfter() {
    const arr = [
        {
            id: 1,
            title: "Hero U-17 Youth Cup",
            duration: "03:07",
            img: highimg,
            link: "https://youtu.be/JbefUyDqjZc?feature=shared",
        },
        {
            id: 2,
            title: "Title 2",
            duration: "01:45",
            img: highimg2,
            link: "https://youtu.be/JbefUyDqjZc?feature=shared",
        },
        {
            id: 3,
            title: "Title 3",
            duration: "04:12",
            img: highimg3,
            link: "https://youtu.be/JbefUyDqjZc?feature=shared",
        },
    ];

    return (
        <div id="highlight">
            <div className="fst">
                {arr.map((item) => (
                    <a
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card"
                    >
                        <img src={item.img} alt={item.title} />
                        <div className="overlay">
                            <p className="title">{item.title}</p>
                            <p className="duration">⏵ {item.duration}</p>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default CenterAfter;
