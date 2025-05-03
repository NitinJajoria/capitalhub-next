"use client";

import { motion } from "framer-motion";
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

const Testimonials = () => {
	return (
		<section className="w-full py-12 px-8 flex flex-col justify-center items-center relative">
			<motion.div
				className="text-center"
				initial={{ opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.8 }}
			>
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
					<span className="bg-[#8484843f] rounded-full py-1 px-3 ">What </span>
					our customer
				</h1>
				<h1 className="text-3xl md:text-4xl lg:text-5xl font-bold pb-2 border-b-4 border-yellow-600">
					say about us
				</h1>
			</motion.div>

			<motion.div
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				viewport={{ once: true }}
				transition={{ duration: 0.8, delay: 0.2 }}
				className="w-full md:w-[90%] lg:w-[80%] xl:w-[50%] my-11 mx-auto flex justify-center items-center bg-[#d7eedd4d] rounded-3xl"
			>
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
			</motion.div>

			<div className="hidden lg:block">
				<Image
					className="absolute left-52 top-0 w-24 h-24"
					src={Pic1}
					alt="Pic1"
				/>
				<Image
					className="absolute left-52 top-52 w-48 h-48"
					src={Pic2}
					alt="Pic2"
				/>
				<Image
					className="absolute left-24 top-52 w-12 h-12"
					src={Pic3}
					alt="Pic3"
				/>
				<Image
					className="absolute left-24 top-96 w-24 h-24"
					src={Pic4}
					alt="Pic4"
				/>
				<Image
					className="absolute right-72 top-80 w-32 h-w-32"
					src={Pic5}
					alt="Pic5"
				/>
				<Image
					className="absolute right-24 top-52 w-48 h-48"
					src={Pic6}
					alt="Pic6"
				/>
				<Image
					className="absolute right-52 top-24 w-12 h-w-12"
					src={Pic7}
					alt="Pic7"
				/>
				<Image
					className="absolute right-24 top-0 w-24 h-24"
					src={Pic8}
					alt="Pic8"
				/>
			</div>

			<div className="flex justify-center items-center -m-3 sm:m-5 lg:hidden">
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic1}
					alt="Pic1"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic2}
					alt="Pic2"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic3}
					alt="Pic3"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic4}
					alt="Pic4"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic5}
					alt="Pic5"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic6}
					alt="Pic6"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic7}
					alt="Pic7"
				/>
				<Image
					className="w-10 sm:w-20 h-10 sm:h-20 -mr-3 sm:-mr-5"
					src={Pic8}
					alt="Pic8"
				/>
			</div>
		</section>
	);
};

export default Testimonials;
