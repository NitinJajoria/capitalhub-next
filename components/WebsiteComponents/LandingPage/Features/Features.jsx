"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import styles from "./Features.scss";

export default function Features({ dataObject, btnClass, ltr }) {
  // Destructure props
  const { heading, desktopText, mobileText, btnText, image } = dataObject;

  // Intersection Observer
  const { inView, ref } = useInView({
    triggerOnce: true,
    fallbackInView: true,
    threshold: 0.25,
  });

  return (
    <div
      className={`${styles.featuresContainer} ${inView ? styles.opacity1 : styles.opacity0}`}
      ref={ref}
    >
      <div
        className={`${styles.contentGrid} d-flex flex-column justify-content-between ${
          ltr ? "flex-xl-row" : "flex-xl-row-reverse"
        }`}
      >
        {/* Text */}
        <div
          className={`${styles.textColumn} d-flex flex-column gap-xl-4 gap-2 justify-content-center ${
            ltr ? styles.slideLeft : styles.slideRight
          } ${inView ? styles.slideReset : ""}`}
        >
          {/* Heading */}
          <h1>{heading}</h1>

          {/* Desktop Text */}
          <div>
            {desktopText.map((text, index) => (
              <p key={index} className={styles.desktopPara}>{text}</p>
            ))}
          </div>

          {/* Mobile Text */}
          <p className={styles.mobilePara}>{mobileText}</p>

          {/* Button */}
          <Link href="/signup">
            <button className={`${styles.btnBase} ${btnClass}`}>{btnText}</button>
          </Link>
        </div>

        {/* Image */}
        <div
          className={`${styles.imageWrapper} ${ltr ? styles.slideRight : styles.slideLeft} ${
            inView ? styles.slideReset : ""
          }`}
        >
          <Image
            className="img-fluid"
            src={image}
            alt={heading}
            width={500} // Adjust width based on your requirement
            height={300} // Adjust height based on your requirement
            priority // Optimized loading
          />
        </div>
      </div>
    </div>
  );
}
