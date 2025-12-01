import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";

const Testimonials = () => {
	const slider = useRef();
	let tx = 0;
	const slideForward = () => {
		if (tx > -50) {
			tx -= 25;
		}
		slider.current.style.transform = `translateX(${tx}%)`;
	};
	const slideBackward = () => {
		if (tx < 0) {
			tx += 25;
		}
		slider.current.style.transform = `translateX(${tx}%)`;
	};

	return (
		<div className="testimonials">
			<img
				src={next_icon}
				alt=""
				className="next-btn"
				onClick={slideForward}
			/>
			<img
				src={back_icon}
				alt=""
				className="back-btn"
				onClick={slideBackward}
			/>
			<div className="slider">
				<ul ref={slider}>
					<li>
						<div className="slide">
							<div className="user-info">
								<img src={user_1} alt="" />
								<div>
									<h3>Emily Carter</h3>
									<span>LearnSphere, UK</span>
								</div>
							</div>
							<p>
								Choosing this university was the best decision I
								made for my career. The hands-on approach and
								supportive faculty helped me land my dream job
								even before I graduated. The curriculum is
								incredibly relevant to today's industry needs.
							</p>
						</div>
					</li>
					<li>
						<div className="slide">
							<div className="user-info">
								<img src={user_2} alt="" />
								<div>
									<h3>Michael Chen</h3>
									<span>BrightPath, Canada</span>
								</div>
							</div>
							<p>
								The collaborative environment is unparalleled. I
								had the opportunity to work on real-world
								projects with students from diverse backgrounds,
								which broadened my perspective and enhanced my
								teamwork skills significantly.
							</p>
						</div>
					</li>
					<li>
						<div className="slide">
							<div className="user-info">
								<img src={user_3} alt="" />
								<div>
									<h3>Sophia Rodriguez</h3>
									<span>AcademiaNext, Australia</span>
								</div>
							</div>
							<p>
								I was amazed by the quality of the resources and
								the dedication of the professors. They are true
								experts in their fields and are genuinely
								invested in their students' success. I feel
								well-prepared for my professional career.
							</p>
						</div>
					</li>
					<li>
						<div className="slide">
							<div className="user-info">
								<img src={user_4} alt="" />
								<div>
									<h3>David Lee</h3>
									<span>ScholarHub, USA</span>
								</div>
							</div>
							<p>
								The flexibility of the programs allowed me to
								balance my studies with a part-time job. The
								career services team was also fantastic,
								providing invaluable guidance on my resume and
								interview skills. I highly recommend it!
							</p>
						</div>
					</li>
				</ul>
			</div>
		</div>
	);
};

export default Testimonials;
