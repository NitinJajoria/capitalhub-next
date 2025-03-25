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
      className={`features_container ${
        inView ? "opacity-1" : "opacity-0"
      } overflow-hidden`}
      ref={ref}
    >
      <div
        className={`content_grid d-flex flex-column justify-content-between ${
          ltr ? "flex-xl-row" : "flex-xl-row-reverse"
        } `}
      >
        {/* Text */}
        <div
          className={`text_column d-flex flex-column gap-xl-4 gap-2 justify-content-center ${
            ltr ? "slide-left" : "slide-right"
          } ${inView ? "slide-reset" : ""} `}
        >
          {/* Heading */}
          <h1>{heading}</h1>

          {/* Desktop Text */}
          <div>
            {desktopText.map((text, index) => (
              <p key={index} className="desktop_para">{text}</p>
            ))}
          </div>

          {/* Mobile Text */}
          <p className="mobile_para">{mobileText}</p>

          {/* Button */}
          <Link href="/signup">
            <button className={`btn-base ${btnClass}`}>{btnText}</button>
          </Link>
        </div>

        {/* Image */}
        <div
          className={`image__wrapper ${ltr ? "slide-right" : "slide-left"} ${
            inView ? "slide-reset" : ""
          } `}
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
