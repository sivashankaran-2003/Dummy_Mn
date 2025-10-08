import Image from "next/image";

interface PromoCardData {
  id: number;
  image: string;
  title: string;
  description: string;
  buttonText: string;
  link: string;
  bgColor?: string;
}

const promoCards: PromoCardData[] = [
  {
    id: 1,
    image: "/placeHolder.png", // replace with your actual image
    title: "Luxury Shopping, Reimagined Online",
    description:
      "Experience luxury shopping from home with our expert-guided virtual consultations.",
    buttonText: "Book Now",
    link: "#",
  },
  {
    id: 2,
    image: "/placeHolder.png",
    title: "Plan Your Visit, Shop at Ease",
    description: "Stress-free shopping starts witha planned visit",
    buttonText: "Reserve Your Slot",
    link: "#",
    bgColor: "bg-green-50",
  },
];

const PromoSection = () => {
  return (
    <div className="max-w-[1320px] mx-auto  grid grid-cols-1 md:grid-cols-2 gap-8">
      {promoCards.map((card) => (
        <div
          key={card.id}
          className={`flex flex-col sm:flex-row items-center gap-6 bg-[#fdf6f0] p-6 rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg ${card.bgColor || ""
            }`}
        >
          <div className="w-1/3 flex justify-center">
            <Image
              src={card.image}
              alt={card.title}
              width={160}
              height={160}
              className="rounded-xl object-cover"
            />
          </div>

          <div className="flex-1 space-y-3">
            <h3 className="text-4xl font-medium text-[#7b1b57]">
              {card.title}
            </h3>
            <p className="text-gray-600 text-base">{card.description}</p>
            <a
              href={card.link}
              className="inline-block border border-[#7b1b57] text-[#7b1b57] px-4 py-2 rounded-full text-sm hover:bg-[#7b1b57] hover:text-white transition-all"
            >
              {card.buttonText}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PromoSection;
