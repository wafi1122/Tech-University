import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'


const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "70013421-0f55-4974-94c4-c9c523762ac9");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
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
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={msg_icon} alt="" /></h3>
                <p>Feel free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to provide exceptional service to our university community.</p>
                <ul>
                    <li><img src={mail_icon} alt="" />Contactus@gmail.com</li>
                    <li><img src={phone_icon} alt="" />+1 123 345 533</li>
                    <li><img src={location_icon} alt="" />77 Massachusetts Ave, Cambridge <br />
                        MA 02139, United States</li>
                </ul>
            </div>
            <div className="contact-col">
                <form action="" onSubmit={onsubmit}>
                    <label>Your Name</label>
                    <input type="text" name='name' placeholder='Enter Your Name' required />
                    <label htmlFor="">Phone Number</label>
                    <input type="tel" required name='phone' placeholder='Enter Your Phonr Number' />
                    <label htmlFor="">Write Your Message Here..</label>
                    <textarea name="message" rows='6' placeholder='Enter Your Message' required id=""></textarea>
                    <button className='btn dark-btn' type='submit'>Submit Now <img src={white_arrow} alt="" /></button>
                </form>
                <span>{result}</span>
            </div>

        </div>
    )
}

export default Contact