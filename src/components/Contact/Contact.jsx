import React, { useState } from "react";
import "./Contact.css";
import msg_icon from "../../assets/msg-icon.png";
import mail_icon from "../../assets/mail-icon.png";
import phone_icon from "../../assets/phone-icon.png";
import location_icon from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";

const Contact = () => {
	const [result, setResult] = useState("");

	const onSubmit = async (event) => {
		event.preventDefault();
		setResult("Sending....");
		const formData = new FormData(event.target);
		formData.append("access_key", "85b72a07-d7f5-41aa-8c6d-0d74cf576330");

		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			body: formData,
		});

		const data = await response.json();
		if (data.success) {
			setResult("Form Submitted Successfully");
			event.target.reset();
		} else {
			console.log("Error", data);
			setResult(data.message);
		}
	};

	return (
		<div className="contact">
			<div className="contact-col">
				<h3>
					Send us a message <img src={msg_icon} alt="" />
				</h3>
				<p>
					We're here to help and answer any questions you might have.
					Whether you have a question about our programs, admissions,
					or anything else, our team is ready to assist you. We look
					forward to hearing from you!
				</p>
				<ul>
					<li>
						<img src={mail_icon} alt="" />
						info@learnsphere.edu
					</li>
					<li>
						<img src={phone_icon} alt="" />
						+1 (555) 123-4567
					</li>
					<li>
						<img src={location_icon} alt="" />
						77 Massachusetts Ave, Cambridge <br /> MA 02139, United
						States
					</li>
				</ul>
			</div>
			<div className="contact-col">
				<form onSubmit={onSubmit}>
					<label>Your Name</label>
					<input
						type="text"
						name="name"
						placeholder="Enter your name"
						required
					/>
					<label>Phone Number</label>
					<input
						type="tel"
						name="phone"
						placeholder="Enter your mobile number"
						required
					/>
					<label>Write your message here</label>
					<textarea
						name="message"
						rows="6"
						placeholder="Enter your message"
						required
					></textarea>
					<button type="submit" className="btn dark-btn">
						Submit now
						<img src={white_arrow} alt="" />
					</button>
				</form>
				<span>{result}</span>
			</div>
		</div>
	);
};

export default Contact;
