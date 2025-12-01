import "./Hero.css";
import dark_arrow from "../../assets/dark-arrow.png";
import React from "react";

const Hero = () => {
	return (
		<div className="hero container">
			<div className="hero-text">
				<h1>Pioneering the Future of Learning</h1>
				<p>
					Our innovative platform and forward-thinking curriculum
					equip students with the essential skills and knowledge to
					thrive in tomorrow's world.
				</p>
				<button className="btn">
					Explore more <img src={dark_arrow} />
				</button>
			</div>
		</div>
	);
};

export default Hero;
