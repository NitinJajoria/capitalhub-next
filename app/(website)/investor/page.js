"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import OurInvestorCard from "@/components/Card/OurInvestorCard/OurInvestorCard";

export default function OurInvestor() {
  useEffect(() => {
    document.title = "Our Investors | The Capital Hub";
  }, []);

  return (
    <div className="container investor_main_container">
      <div className="container">
        <Link href="/">
          <div className="back-link">
            <Image src="/Images/BackIcon.svg" alt="Back" width={20} height={20} />
            <span>Back</span>
          </div>
        </Link>

        <section className="heading_section_investor">
          <div className="title_and_image">
            <Image src="/Images/service/Group 15409.svg" alt="Investor" width={50} height={50} />
            <h2>Investor</h2>
          </div>
        </section>

        <section className="row image_and_text">
          <div className="col-lg-4 col-md-12">
            <div className="image_section">
              <Image src="/Images/ourInvestor/InvestorIcon.png" alt="Investor" width={300} height={300} />
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="text_section">
              <h1>READY TO BE AN ANGEL INVESTOR?</h1>
              <p>
                Begin your journey of Angel investment with as low as INR 2.5 - 5 Lakhs. The Capital HUB focuses on
                connecting angels with the right startups in their preferred area and industry of investment.
                <br />
                <br />
                The Capital HUB always provides investors with verified, authenticated, and fully documented startups.
                Capital HUB focuses on the 3M's (management, Market, and mathematics), product, technology, startup
                stage, founder's experience, current traction, and many more to help find the right fit to begin your
                angel investment journey with Capital HUB.
              </p>

              <h1>COMPLIANCE AND DUE DILIGENCE</h1>
              <p>
                Startups and founders are thoroughly vetted through our due diligence processes such as LDD, FDD, and
                CDD to make a smoother decision and save time while you begin your investing journey.
              </p>

              <h1>CONVENIENCE</h1>
              <p>End-to-End Documentation and handholding is done by The Capital HUB.</p>
            </div>
          </div>
        </section>

        <section className="row benifits_container">
          <h1>BENEFITS OF BEING AN ANGEL INVESTOR WITH THE CAPITAL HUB</h1>
          <OurInvestorCard />
        </section>
      </div>
    </div>
  );
}
