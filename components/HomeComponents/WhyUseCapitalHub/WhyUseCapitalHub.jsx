"use client";

import Image from "next/image";
import NP_img from "@/public/Images/websiteImages/networking-platform.png";
import rocket from "@/public/Images/websiteImages/rocket.png";
import onelink1 from "@/public/Images/websiteImages/create-onelink3.png";
import onelink2 from "@/public/Images/websiteImages/create-onelink2.png";
import onelink3 from "@/public/Images/websiteImages/create-onelink1.png";
import "./WhyUseCapitalHub.scss";

const WhyUseCapitalHub = () => {
  const cards = [
    {
      img: NP_img,
      title: "Networking Platform",
      description:
        "Unlock the potential of your startup by connecting with the ideal angel investors tailored to your preferences. Our advanced filtering system ensures you find the perfect match, crucial for achieving your startup's success. Don't miss out on this opportunity to take your business to new heights.",
    },
    {
      img: rocket,
      title: "Angel Investment Made Easy",
      description:
        "Secure funding effortlessly by connecting with top-tier angel investors who align with your business goals. Our intuitive platform simplifies the investment process, helping your startup grow faster with the right investors on board.",
    },
  ];

  return (
    <div className="whyUseCapitalHub-container">
      <h1>
        Why Use <span>Capital HUB's</span> Platform?
      </h1>

      {/* Feature Cards */}
      <div className="whyUseCapitalHub-container-cards">
        {cards.map((card, index) => (
          <div key={index} className="whyUseCapitalHub-container-cards-card">
            <Image src={card.img} alt={card.title} />
            <div className="whyUseCapitalHub-container-cards-card-title">
              {card.title}
            </div>
            <div className="whyUseCapitalHub-container-cards-card-description">
              {card.description}
            </div>
          </div>
        ))}
      </div>

      {/* OneLink Section */}
      <div className="whyUseCapitalHub-container-onelink-card">
        <div className="whyUseCapitalHub-container-onelink-card-top">
          <Image src={onelink1} alt="Create OneLink" />
          <h3>Create your Onelink now</h3>
        </div>
        <p>
          With our innovative "OneLink" feature, managing your startup's
          communication has never been easier. Say goodbye to the hassle of
          multiple attachments and lengthy emails. Now, you can effortlessly
          share all vital information, including pitch decks, documents, and
          crucial updates, using just one convenient and easily accessible link.
        </p>
        <div className="whyUseCapitalHub-container-onelink-card-images">
          <Image className="onelink2" src={onelink2} alt="Onelink Feature 2" />
          <Image className="onelink3" src={onelink3} alt="Onelink Feature 3" />
        </div>
      </div>
    </div>
  );
};

export default WhyUseCapitalHub;
