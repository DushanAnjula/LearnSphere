import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Programs from "./components/Programs/Programs.jsx";
import Title from "./components/Title/Title.jsx";
import About from "./components/About/About.jsx";
import Campus from "./components/Campus/Campus.jsx";
import Testimonials from "./components/Testimonials/Testimonials.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import VideoPlayer from "./components/VideoPlayer/VideoPlayer.jsx";
import { ScaleLoader } from "react-spinners";
import "./App.css";

const App = () => {
	const [playState, setPlayState] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Simulate or trigger actual loading logic here
		// For now, hide loader after 1.5 seconds
		const timer = setTimeout(() => {
			setLoading(false);
		}, 1500);

		return () => clearTimeout(timer);
	}, []);

	return (
		<div>
			{loading && (
				<div className="loader-overlay">
					<ScaleLoader
						color="#212ea0"
						height={100}
						width={10}
						radius={5}
						margin={8}
					/>
				</div>
			)}
			<Navbar />
			<Hero />
			<div className="container">
				<Title subTitle="Our PROGRAM" title="What We Offer" />
				<Programs />
				<About setPlayState={setPlayState} />
				<Title subTitle="GALLERY" title="Campus Photos" />
				<Campus />
				<Title subTitle="TESTIMONIALS" title="What Student Says" />
				<Testimonials />
				<Title subTitle="CONTACT US" title="Get in Touch" />
				<Contact />
				<Footer />
			</div>
			<VideoPlayer playState={playState} setPlayState={setPlayState} />
		</div>
	);
};

export default App;
