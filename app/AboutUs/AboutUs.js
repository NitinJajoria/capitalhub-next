'use client';

import Image from 'next/image';
import { useEffect } from 'react';
// import CoInvestorCard from '../Card/AboutUs/CoInvestor/CoInvestorCard';
// import MeetOurTeam from '../Card/AboutUs/MeetOurTeam/MeetOurTeam';
import PramodImage from '@/public/Images/Pramod.jpeg';
import './AboutUs.scss';

const AboutUs = () => {
  useEffect(() => {
    document.title = 'About Us | The Capital Hub';
  }, []);

  return (
    <div className="container-fluid aboutus_container">
      <div className="row title_text_row">
        <h2>Helping Millions of Indians build startups</h2>
      </div>
      <div className="container mx-auto mt-4">
        <div className="about_us_title_text">
          <h2>About Us</h2>
          <p>
            Welcome to The Capital HUB, where our mission is to empower
            millions of aspiring Indian entrepreneurs in building successful
            startups. Our platform provides a dynamic ecosystem, connecting
            startups with investors and mentors, fostering growth and
            innovation. With a relentless commitment to supporting the startup
            community, we strive to be the driving force behind India's
            entrepreneurial revolution. Join us on this exciting journey as we
            collectively shape a thriving future for the Indian startup
            landscape.
          </p>
        </div>

        <div className="founder_section mb-5">
          <h1>Founding team</h1>
          <div className="founder_container">
            <div className="image rounded-circle">
              <Image
                src={PramodImage}
                className="rounded-circle"
                alt="founder"
                width={150}
                height={150}
              />
            </div>
            <div className="text_content">
              <h2>Pramod Badiger</h2>
              <span>Founder and CEO</span>
              <p className="para_margin">
                With an entrepreneurial spirit and a flair for innovation,
                Pramod Badiger, the Founder and CEO of The Capital HUB, is a
                force to be reckoned with. He thrives on structured processes
                but cherishes the beauty of unscripted conversations. Pramod
                prefers informal meetings and keeps business updates formal,
                effortlessly balancing the best of both worlds.
                <br />A true believer in diving deep into the details and
                envisioning the future, he is often found crystal ball gazing
                to chart the path ahead. As the silent cheerleader and
                occasional horse whisperer at The Capital HUB, Pramod lends
                his unwavering support to founders, encouraging them to build
                their businesses with conviction and individuality. To him,
                it's not just about offering opinions; it's about empowering
                founders to shape their dreams on their terms.
              </p>
            </div>
          </div>
        </div>

        <div className="about_us_title_text">
          <h2>Our Story</h2>
          <p>
            Once upon a time, in the bustling world of startups, Pramod
            embarked on an exciting journey. He found himself in the company
            of passionate founders brimming with optimistic ideas. As he
            delved deeper, he realized that building visionary products was
            only the beginning of their adventure. These brilliant minds faced
            a daunting challenge - raising funds!
          </p>
          <p>
            In the year 2021, a whopping $42 billion was raised by startups in
            India, and the global funding frenzy reached a staggering $621
            billion. Yet, a puzzling 30% of these funds eluded the grasp of
            new early-stage startups.
          </p>
          <p>
            The founders' quest for the perfect Strategic Angel Investors
            became the stuff of legends. They yearned for more than just
            capital; they craved the magic of networking and the wisdom of
            mentorship to turn their dreams into realities.
          </p>
          <p>That's why we started The Capital HUB</p>
        </div>

        <div className="about_us_title_text meet_our_team">
          <h2 className="mb-5">Meet our Warriors</h2>
          {/* <MeetOurTeam /> */}
        </div>

        <div className="about_us_title_text co-investor_title mb-5">
          <h2 className="mb-3">Our Collaborations</h2>
          {/* <CoInvestorCard /> */}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;