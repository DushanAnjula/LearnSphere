import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = ({ setPlayState }) => {
	return (
		<div className="about">
			<div className="about-left">
				<img src={about_img} alt="" className="about-img" />
				<img
					src={play_icon}
					alt=""
					className="play-icon"
					onClick={() => {
						setPlayState(true);
					}}
				/>
			</div>
			<div className="about-right">
				<h3>About UNIVERSITY</h3>
				<h2>Nurturing Tomorrow's Leaders Today</h2>
				<p>
					Embark on a transformative educational journey with a focus
					on innovation, hands-on learning, and personalized
					mentorship. Our commitment is to go beyond traditional
					education, preparing you not just for a career, but for a
					life of impact and leadership.
				</p>
				<p>
					At the heart of our institution is a cutting-edge curriculum
					developed by industry experts. We believe in learning by
					doing, providing students with real-world projects and
					challenges that foster critical thinking and problem-solving
					skills.
				</p>
				<p>
					Whether your passion lies in technology, arts, or sciences,
					our diverse programs and vibrant campus community offer the
					perfect environment to explore your interests, unlock your
					potential, and shape a brighter future for yourself and the
					world.
				</p>
			</div>
		</div>
	);
};

export default About;
