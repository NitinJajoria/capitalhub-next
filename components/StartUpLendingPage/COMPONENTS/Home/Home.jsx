"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CountUp from "react-countup";
import { TiStarFullOutline } from "react-icons/ti";
import styles from "./home.module.scss";

export default function HomePage() {
  const [startAnimation, setStartAnimation] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setStartAnimation(true);
  }, []);

  return (
    <div className={styles.home}>
      <div className={styles.homeContainer}>
        {/* Background Images */}
        <Image src="/Images/HomeStartup/bg.png" alt="background" className={styles.bgImage} width={900} height={550} />
        <Image src="/Images/HomeStartup/line.png" alt="line" className={styles.lineImage} width={1920} height={50} />

        {/* Best Startup Section */}
        <div className={styles.bestStartup}>
          <h1>
            <b>Best fundraising platform in India</b>
            <Image src="/Images/HomeStartup/flag.png" className={styles.flag} alt="India" width={40} height={25} />
          </h1>
        </div>

        {/* Rotated Text */}
        <div className={styles.rotatedText}>
          <TiStarFullOutline className={styles.starIcon} />
          <div className={styles.circleText}>
            {"ARE YOU A STARTUP?".split("").map((char, index) => (
              <span key={index}>{char}</span>
            ))}
          </div>
        </div>

        {/* Heading */}
        <h1 className={styles.mainHeading}>
          Raise Funds Like A <span>Pro</span>
        </h1>

        {/* Description */}
        <p className={styles.description}>
          Funds refer to pooled investment vehicles that gather capital from multiple investors to invest in a diversified portfolio of assets. The main types of funds include mutual funds, exchange-traded funds (ETFs), hedge funds, and index funds.
        </p>

        {/* Community Section */}
        <div className={styles.community}>
          <h1><b>Join our community</b></h1>
        </div>

        {/* Stats */}
        <div className={styles.stats}>
          {[
            { label: "STARTUPS", count: 2000, img: "/Images/HomeStartup/StartupPlus.png" },
            { label: "Angels", count: 800, img: "/Images/HomeStartup/AngelPlus.png" },
            { label: "VC", count: 27, img: "/Images/HomeStartup/VCPlus.png" },
            { label: "Syndicates", count: 38, img: "/Images/HomeStartup/SyndicatePlus.png" }
          ].map((item, index) => (
            <div className={styles.stat} key={index}>
              <Image src={item.img} alt={item.label} className={styles.triangleIcon} width={50} height={50} />
              <h1><b><i>{item.label} : <CountUp start={startAnimation ? 0 : null} end={item.count} duration={2} />+</i></b></h1>
            </div>
          ))}
        </div>

        {/* Venture Partner Section */}
        <div className={styles.partner}>
          <h1><strong>VENTURE PARTNER</strong></h1>
          <div className={styles.ventureImg}>
            <Image src="/Images/HomeStartup/venture-bg.png" alt="Venture" width={300} height={150} />
            <h1>
              <b>
                <i>
                  Inflection Point Ventures (IPV) is a 14,000+ strong angel investing firm which supports new-age entrepreneurs, providing them monetary & experiential capital by connecting them with a diverse group of investors.
                </i>
              </b>
            </h1>
          </div>
        </div>

        {/* Call to Action */}
        <button onClick={() => router.push("/signup")} className={styles.joinButton}>
          Join now to raise funds like a pro
        </button>
      </div>
    </div>
  );
}
