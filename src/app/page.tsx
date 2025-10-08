"use client";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/app/about/page";
import { useRouter } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import RelatedProducts from "../components/RelatedProducts";
import GiftedWithHeartCarousel from "@/components/GiftedWithHeartCarousel";
import EarCandySection from "@/components/EarCandySection";
import ValuePropositionSection from "@/components/ValuePropositionSection";
import AboutUsSection from "@/components/AboutUsSection ";
import ScrollAnimatedSection from "@/components/ScrollAnimatedSection";
import JewelleryVideoHero from "@/components/JewelleryVideoHero";
import CuratedClassics from "@/components/CuratedClassics";
import Testimonials from "@/components/testinomial";
import VideoCarousel from "@/components/VideoCarousel";
import Image from "next/image";
import CTA from "@/components/CTA";
import InteractiveJewelryDisplay from "@/components/InteractiveJewelryDisplay";

export default function Home() {
  const router = useRouter();

  return (
    <>
      {/* <RelatedProducts /> */}
      <div>
        <div className="py-10 px-3">
          <GiftedWithHeartCarousel />
          <EarCandySection />
        </div>
        <div>
          <ValuePropositionSection />
          <AboutUsSection />
          <JewelleryVideoHero />
          <ScrollAnimatedSection />
          <CTA />
          <InteractiveJewelryDisplay />
          <CuratedClassics />
          {/* <RelatedProducts count={5} /> */}
          <Testimonials />
          <VideoCarousel />
          <div className="w-full bg-[#fffbf9] flex justify-center">
            <div className="w-full max-w-[1920px]">
              <Image
                src="/Subhiksham_Banner.png"
                alt="Subhiksham Banner"
                width={1920}
                height={400}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
