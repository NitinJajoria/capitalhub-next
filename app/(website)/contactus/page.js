"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import emailjs from "emailjs-com";
import AfterSuccessPopUp from "@/components/Popup/AfterSuccessPopUp/AfterSuccessPopUp";
import { selectTheme } from "@/store/features/design/designSlice";
import { useSelector } from "react-redux";
import { BsTelephone } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { VscSend } from "react-icons/vsc";
import "./contactus.scss"; // Ensure it's using Tailwind or properly scoped

const ContactUs = () => {
  const initialForm = {
    name: "",
    email: "",
    mobileNumber: "",
    category: "fundraising",
    description: "",
  };

  const [contactForm, setContactForm] = useState({ ...initialForm });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const onChangeFormHandler = (event) => {
    const { name, value } = event.target;
    setContactForm((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const formSubmitHandler = (event) => {
    event.preventDefault();

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          name: contactForm.name,
          email: contactForm.email,
          mobile: contactForm.mobileNumber,
          inquiryType: contactForm.category,
          description: contactForm.description,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        setFormSubmitted(true);
        setContactForm(initialForm);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  useEffect(() => {
    document.title = "Contact Us | The Capital Hub";
  }, []);

  const theme = useSelector(selectTheme);

  return (
    <div className="contact_us_container" data-bs-theme={theme}>
      {formSubmitted && <AfterSuccessPopUp contactFrom onClose={() => setFormSubmitted(false)} />}

      <div className="container-fluid contactus_container">
        <div className="title_section">
          <h2>Contact Us</h2>
          <span className="mx-2">Our experts will be happy to assist you with your queries</span>
        </div>

        <div className="container mt-5">
          <form className="d-flex gap-3 flex-column" onSubmit={formSubmitHandler}>
            <div className="row row-cols-1 row-cols-lg-2">
              <div className="form-input col">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={contactForm.name}
                  onChange={onChangeFormHandler}
                  required
                />
              </div>
              <div className="form-input col">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={contactForm.email}
                  onChange={onChangeFormHandler}
                  required
                />
              </div>
            </div>

            <div className="row row-cols-1 row-cols-lg-2">
              <div className="form-input col">
                <label htmlFor="mobileNumber">Mobile Number</label>
                <input
                  id="mobileNumber"
                  type="tel"
                  name="mobileNumber"
                  value={contactForm.mobileNumber}
                  onChange={onChangeFormHandler}
                  required
                />
              </div>
              <div className="form-input col">
                <label htmlFor="category">Choose one</label>
                <select
                  id="category"
                  name="category"
                  value={contactForm.category}
                  onChange={(e) => onChangeFormHandler(e)}
                  required
                >
                  <option value="fundraising">Fundraising</option>
                  <option value="webdevelopment">Web Development</option>
                </select>
              </div>
            </div>

            <div className="form-input px-2">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={contactForm.description}
                onChange={onChangeFormHandler}
                rows={5}
                required
              />
            </div>

            <button type="submit">Submit</button>
          </form>

          <div className="card-container card-container_contact mt-3">
            <div className="card">
              <BsTelephone size={75} />
              <div className="text_content">
                <h2>Customer Support</h2>
                <span style={{ color: "#FD5901", fontSize: "15px", cursor: "pointer" }}>
                  +91 6366255319, +91 8217839506
                </span>
                <p>You may call us Monday to Friday 9:00 am - 5:30 pm.</p>
              </div>
              <button>
                <Link href="tel:+918217839506">Call Us</Link>
              </button>
            </div>

            <div className="card">
              <VscSend size={75} />
              <div className="text_content">
                <h2>Email us</h2>
                <span style={{ color: "#FD5901", fontSize: "15px", fontWeight: "500" }}>
                  investments@thecapitalhub.in
                </span>
                <p>Our customer support team will respond as soon as possible.</p>
              </div>
              <button>
                <Link href="mailto:investments@thecapitalhub.in">Send Email</Link>
              </button>
            </div>

            <div className="card">
              <CiLocationOn size={75} />
              <div className="text_content">
                <h2>Our address</h2>
                <p>
                  The Capital Hub <br />
                  7th block, Jayanagar, <br /> Bengaluru - 560070
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="title_section mb-5">
          <h2>Follow us on</h2>
          <div className="followus_image_section">
            <Link href="https://facebook.com">
              <Image src="/Images/fb_contact.svg" alt="Facebook" width={40} height={40} />
            </Link>
            <Link href="https://instagram.com/capitalhub_official">
              <Image src="/Images/insta_contact.svg" alt="Instagram" width={40} height={40} />
            </Link>
            <Link href="https://twitter.com/TheCapitalHub_">
              <Image src="/Images/tw_contact.svg" alt="Twitter" width={40} height={40} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
