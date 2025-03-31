import Image from "next/image";
import ComaImg from "@/public/Images/websiteImages/Picture1.png";
import ComaImg2 from "@/public/Images/websiteImages/Picture2.png";
import Pic1 from "@/public/Images/websiteImages/Picture3.png";
import Pic2 from "@/public/Images/websiteImages/Picture4.png";
import Pic3 from "@/public/Images/websiteImages/Picture5.png";
import Pic4 from "@/public/Images/websiteImages/Picture6.png";
import Pic5 from "@/public/Images/websiteImages/Picture7.png";
import Pic6 from "@/public/Images/websiteImages/Picture8.png";
import Pic7 from "@/public/Images/websiteImages/Picture9.png";
import Pic8 from "@/public/Images/websiteImages/Picture10.png";
import "./About.scss";

const AboutUs = () => {
	return (
		<div className="w-full py-12 px-8 flex flex-col justify-center items-center relative">
			<div className="text-center">
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
					<span className="bg-[#8484843f] rounded-full py-1 px-3 ">What </span>
					our customer
				</h1>
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold pb-2 border-b-4 border-yellow-600">
					say about us
				</h1>
			</div>

			<div className="w-full md:w-[90%] lg:w-[80%] xl:w-[50%] my-11 mx-auto flex justify-center items-center bg-[#d7eedd4d] rounded-3xl">
				<p className="text-center text-2xl py-4 px-8">
					<Image
						src={ComaImg}
						alt="ComaImg"
						width={35}
						height={35}
						className="w-9 h-auto"
					/>
					Elementum delivered the site with inthe timeline as they requested.
					Inthe end, the client found a 50% increase in traffic with in days
					since its launch. They also had an impressive ability to use
					technologies that the company hasn`t used, which have also proved to
					be easy to use and reliable
					<Image
						src={ComaImg2}
						alt="ComaImg2"
						width={35}
						height={35}
						className="ml-auto w-9 h-auto"
					/>
				</p>
			</div>

			<div className="aboutus-images">
				<Image className="pic1" src={Pic1} alt="Pic1" />
				<Image className="pic2" src={Pic2} alt="Pic2" />
				<Image className="pic3" src={Pic3} alt="Pic3" />
				<Image className="pic4" src={Pic4} alt="Pic4" />
				<Image className="pic5" src={Pic5} alt="Pic5" />
				<Image className="pic6" src={Pic6} alt="Pic6" />
				<Image className="pic7" src={Pic7} alt="Pic7" />
				<Image className="pic8" src={Pic8} alt="Pic8" />
			</div>

			<div className="aboutus-images1">
				<Image className="pic" src={Pic1} alt="Pic1" />
				<Image className="pic" src={Pic2} alt="Pic2" />
				<Image className="pic" src={Pic3} alt="Pic3" />
				<Image className="pic" src={Pic4} alt="Pic4" />
				<Image className="pic" src={Pic5} alt="Pic5" />
				<Image className="pic" src={Pic6} alt="Pic6" />
				<Image className="pic" src={Pic7} alt="Pic7" />
				<Image className="pic" src={Pic8} alt="Pic8" />
			</div>
		</div>
	);
};

export default AboutUs;
