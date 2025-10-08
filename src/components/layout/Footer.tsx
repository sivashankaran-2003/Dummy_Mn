'use client'
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const Footer = () => {
  const router = useRouter()
  return (
    // Outer container with main background color
    <footer className="bg-white text-[#7e013f] py-6 md:py-10 px-4 md:px-6 font-serif">
      {/* Inner container with the gold border and light background */}
      <div className="container mx-auto max-w-7xl bg-[#fcf5ea] border-3 border-amberCustom rounded-2xl p-4 md:p-8">
        {/* Top Section: App Download, Logo, Social Media */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-6 md:mb-8 gap-4 md:gap-6">
          {/* Download Text */}
          <div className="flex flex-col items-center text-center">
            <p className="text-xs md:text-sm lg:text-base">
              <span>Download the </span>
              <span className="block"> MN Jewel Park App Now</span>
            </p>
          </div>

          {/* Logo in the center */}
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="MN Jewel Park"
              width={200}
              height={70}
              className="w-40 md:w-56 lg:w-72 h-auto"
            />
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center md:items-end gap-2 md:gap-3">
            <p className="text-xs md:text-sm lg:text-base font-medium">Social Media</p>
            <div className="flex gap-2">
              {/* Social Media Icons */}
              <span className="bg-black rounded-full p-1.5 md:p-2 cursor-pointer hover:bg-[#7e013f] transition">
                <Facebook className="w-4 h-4 md:w-5 md:h-5" fill="white" />
              </span>
              <span className="bg-black rounded-full p-1.5 md:p-2 cursor-pointer hover:bg-[#7e013f] transition">
                <Twitter className="w-4 h-4 md:w-5 md:h-5" fill="white" />
              </span>
              <span className="bg-black rounded-full p-1.5 md:p-2 cursor-pointer hover:bg-[#7e013f] transition">
                <Instagram className="w-4 h-4 md:w-5 md:h-5" fill="white" />
              </span>
              <span className="bg-black rounded-full p-1.5 md:p-2 cursor-pointer hover:bg-[#7e013f] transition">
                <Youtube className="w-4 h-4 md:w-5 md:h-5" fill="white" />
              </span>
              <span className="bg-black rounded-full p-1.5 md:p-2 cursor-pointer hover:bg-[#7e013f] transition">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" fill="white" />
              </span>
            </div>
          </div>
        </div>

        {/* Middle Section: QR Code & Main Links */}
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start pt-4 md:pt-6 border-t border-[#e9b87f]">
          {/* QR Code and App Download Buttons */}
          <div className="flex flex-col items-center gap-3 md:gap-4 w-full lg:w-auto">
            <div className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
              <img
                src="https://placehold.co/400x400"
                alt="QR Code"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div className="flex gap-2 w-full max-w-xs justify-between">
              <Image
                src="/playstore.png"
                alt="Google Play"
                width={120}
                height={40}
                className="w-2/5 h-auto object-contain cursor-pointer hover:opacity-80 transition"
              />
              <Image
                src="/playstore.png"
                alt="App Store"
                width={120}
                height={40}
                className="w-2/5 h-auto object-contain cursor-pointer hover:opacity-80 transition"
              />
            </div>
          </div>

          {/* Links Section Container */}
          <div className="bg-white flex-1 py-4 md:pt-4 md:pb-12 px-4 md:px-6 w-full lg:w-auto border-3 border-amberCustom rounded-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {/* Get To Know Us */}
              <div>
                <h3 className="text-sm md:text-base lg:text-xl mb-2 md:mb-3 underline decoration-amber-500 underline-offset-4 md:underline-offset-8 font-semibold">
                  Get To Know Us
                </h3>
                <ul className="space-y-1 text-xs md:text-sm text-black">
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    About Us
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Brides of India
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Our Store
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Blog
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Help & FAQs
                  </li>
                </ul>
              </div>

              {/* MN Advantage */}
              <div>
                <h3 className="text-sm md:text-base lg:text-xl mb-2 md:mb-3 underline decoration-amber-500 underline-offset-4 md:underline-offset-8 font-semibold">
                  MN Advantage
                </h3>
                <ul className="space-y-1 text-xs md:text-sm text-black">
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    BIS Hallmark Jewellery
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Make To Order
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Free Shipping & Delivery
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Certified Diamonds
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Digi Gold
                  </li>
                </ul>
              </div>

              {/* Customer Support */}
              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="text-sm md:text-base lg:text-xl mb-2 md:mb-3 underline decoration-amber-500 underline-offset-4 md:underline-offset-8 font-semibold">
                  Customer Support
                </h3>
                <ul className="space-y-1 text-xs md:text-sm text-black">
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Cancellation and Returns policy
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Delivery Information
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Enquiry Form
                  </li>
                  <li className="hover:text-amber-700 cursor-pointer transition">
                    Careers
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Copyright and Legal Links */}
      <div className="container mx-auto max-w-7xl mt-4 md:mt-6 pt-3 md:pt-4 text-center text-xs md:text-sm text-gray-700 flex flex-col md:flex-row md:justify-between gap-2 md:gap-4">
        {/* Copyright */}
        <span className="text-black/80">
          © 2025 MN Jewel Park. All Rights Reserved.
        </span>

        {/* Legal Links */}
        <div className="flex flex-wrap gap-3 md:gap-4 justify-center text-[#7e013f] font-medium">
          <span className="hover:text-amber-700 cursor-pointer transition"   onClick={() => router.push("/staticPages/terms-and-conditions")}>
            Terms & Conditions
          </span>
          <span className="hover:text-amber-700 cursor-pointer transition" onClick={()=>router.push('/staticPages/privacy-policy')}>
            Privacy Policy
          </span>
          <span className="hover:text-amber-700 cursor-pointer transition"  onClick={() => router.push("/staticPages/disclaimer")}> 
            Disclaimer
          </span>
        </div>
      </div>
    </footer>

  );
};

export default Footer;