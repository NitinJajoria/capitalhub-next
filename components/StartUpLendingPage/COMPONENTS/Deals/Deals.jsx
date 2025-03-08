"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./deals.module.scss";

export default function Deals() {
  const router = useRouter();

  const deals = [
    {
      img: "/images/deals/img1.png",
      title: "Openleaf",
      description: "At Openleaf, we're revolutionizing logistics for e-commerce businesses. Say goodbye to complexity and skyrocket your growth with our streamlined platform.",
    },
    {
      img: "/images/deals/img2.png",
      title: "Etric",
      description: "An e-Mobility as a Service Enterprise, aiming to be a key player in EV 4W- Urban Shared Mobility Services in India. 100% Electric, Sustainable, Efficient & Reliable solutions.",
    },
    {
      img: "/images/deals/img3.png",
      title: "AgriVijay",
      description: "AgriVijay is India’s first Marketplace of Renewable Energy Products for Farmers & Rural households, reducing their dependency on fossil fuels.",
    },
    {
      img: "/images/deals/img4.png",
      title: "Covesto",
      description: "Covesto is a social trading and investing platform where investors can connect, create groups, and share market opinions for a better learning experience.",
    },
  ];

  return (
    <div className={styles.dealsContainer}>
      <Image src="/images/deals/down.png" alt="background" className={styles.backgroundImage} width={1920} height={500} />

      <center>
        <div className={styles.dealsContent}>
          <h1>Live Deals</h1>
          <p>
            "Startup live deals" refers to real-time investment opportunities in emerging businesses. Join now to discover innovative startups and explore funding options.
          </p>
        </div>
      </center>

      <div className={styles.dealsCards}>
        {deals.map((deal, index) => (
          <div key={index} className={styles.dealCard}>
            <Image src={deal.img} alt={deal.title} width={300} height={200} />
            <h1>{deal.title}</h1>
            <p>{deal.description}</p>
            <button className={styles.grabButton} onClick={() => router.push("/signup")}>
              Join Now
            </button>
          </div>
        ))}
      </div>

      <button className={styles.mainButton} onClick={() => router.push("/signup")}>
        Join To Raise Funds Like A Pro
      </button>
    </div>
  );
}
