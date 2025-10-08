"use client";
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Type for accordion state object
type SectionKey = "metal" | "price" | "review";

// Define the structure for the price table data
interface PriceItem {
  component: string;
  rate?: string;
  weight?: string;
  value?: string;
  discount?: string;
  finalValue: string;
  isTotal?: boolean;
}

const PriceBreakupContent: React.FC = () => {
  const priceData: PriceItem[] = [
    {
      component: "Gold",
      rate: "10945/Gram (22 KT)",
      weight: "27.98 Gram",
      value: "₹3,06,241.10",
      discount: "-",
      finalValue: "₹3,06,241.10",
    },
    {
      component: "Stone",
      rate: "-",
      weight: "3.62 g",
      value: "₹9,050.00",
      discount: "-",
      finalValue: "₹9,050.00",
    },
    {
      component: "Making Charges (50% Off)",
      rate: "-",
      weight: "-",
      value: "₹76,560.28",
      discount: "₹38,280.14",
      finalValue: "₹38,280.14",
    },
    {
      component: "Sub Total",
      isTotal: true,
      finalValue: "₹3,53,571.24",
      value: "₹3,91,851.38",
      discount: "-",
    },
    {
      component: "Tax (Gst) (3%)",
      isTotal: true,
      finalValue: "₹10,607.14",
      value: "₹11,755.54",
      discount: "-",
    },
    {
      component: "Grand Total",
      isTotal: true,
      finalValue: "₹3,64,178.00",
      value: "₹4,03,607.00",
      discount: "₹38,280.14",
    },
  ];

  const brandColor = "text-[#7e013f]";
  const lightBg = "bg-[#FDF8F2]";
  const textGray = "text-gray-700";

  // Responsive Cell Component
  const ResponsiveCell: React.FC<{
    label: string;
    value: string | undefined;
    className?: string;
  }> = ({ label, value, className = "" }) => {
    if (value === undefined || value === "-") return null;
    return (
      <div
        className={`flex justify-between items-center sm:block sm:py-2 ${className}`}
      >
        {/* Label visible only on mobile */}
        <span className={`sm:hidden text-sm font-medium ${brandColor} `}>
          {label}:
        </span>
        {/* Value is visible on both */}
        <span className={`text-base font-medium sm:font-normal text-black`}>
          {value}
        </span>
      </div>
    );
  };

  return (
    <div className="overflow-x-auto">
      {/* Desktop/Tablet Table View */}
      <table className="hidden sm:table w-full border-collapse">
        <thead
          className={`bg-[#e9b87f] text-white ${brandColor} text-sm font-semibold`}
        >
          <tr className="border-b-2 border-white">
            <th className="p-3 text-left">Component</th>
            <th className="p-3 text-right">Rate</th>
            <th className="p-3 text-right">Weight</th>
            <th className="p-3 text-right">Value</th>
            <th className="p-3 text-right">Discount</th>
            <th className="p-3 text-right">Final Value</th>
          </tr>
        </thead>
        <tbody>
          {priceData.map((item, index) => (
            <tr
              key={index}
              className={`border-b border-gray-200 ${
                item.isTotal
                  ? `bg-amber-50 ${brandColor} text-lg font-semibold`
                  : "hover:bg-gray-50"
              }`}
            >
              <td
                className={`p-3 text-left font-serif ${
                  item.isTotal ? brandColor : textGray
                }`}
              >
                {item.component}
              </td>
              <td className="p-3 text-right text-black">{item.rate || "-"}</td>
              <td className="p-3 text-right text-black">{item.weight || "-"}</td>
              <td className="p-3 text-right line-through text-gray-500">
                {item.value || "-"}
              </td>
              <td className="p-3 text-right text-red-600">
                {item.discount || "-"}
              </td>
              <td className={`p-3 text-right ${brandColor}`}>
                {item.finalValue}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Card View (Flex container) */}
      <div className="sm:hidden space-y-4 pt-2">
        {priceData.map((item, index) => (
          <div
            key={index}
            className={`p-4 border border-gray-300 rounded-lg shadow-sm ${
              item.isTotal ? `bg-amber-100 ${brandColor} font-bold` : lightBg
            }`}
          >
            {/* Component Name */}
            <h3 className={`text-lg font-serif mb-2 ${brandColor}`}>
              {item.component}
            </h3>

            <div className="space-y-1">
              {/* Individual Row Items for Mobile */}
              <ResponsiveCell label="Rate" className="text-black" value={item.rate} />
              <ResponsiveCell label="Weight" value={item.weight} />
              <ResponsiveCell
                label="Value"
                value={item.value}
                className="line-through text-gray-500"
              />
              <ResponsiveCell
                label="Discount"
                value={item.discount}
                className="text-red-600"
              />

              {/* Final Value - always prominent */}
              <div className="flex justify-between items-center pt-2 border-t border-gray-200 mt-2">
                <span className={`text-base sm:text-lg font-bold ${brandColor}`}>
                  Final Value:
                </span>
                <span className={`text-base sm:text-xl font-bold ${brandColor}`}>
                  {item.finalValue}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Accordion Item Component with Smooth Animation
interface AccordionItemProps {
  section: SectionKey;
  label: string;
  isOpen: boolean;
  onToggle: (section: SectionKey) => void;
  children: React.ReactNode;
  borderColor: string;
  lightBg: string;
  brandColor: string;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
  section,
  label,
  isOpen,
  onToggle,
  children,
  borderColor,
  lightBg,
  brandColor,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(0);

  useEffect(() => {
    if (isOpen) {
      const contentEl = contentRef.current;
      if (contentEl) {
        setHeight(contentEl.scrollHeight);
      }
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <div className={`mb-2 border-2 ${borderColor} rounded-2xl ${lightBg} overflow-hidden`}>
      <button
        onClick={() => onToggle(section)}
        className={`flex justify-between items-center w-full text-lg font-serif py-3 px-4 transition-colors
          ${isOpen ? `${brandColor} font-semibold` : "text-gray-700"}
        `}
      >
        <span>{label}</span>
        <span className="transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          <ChevronDown className="w-5 h-5" />
        </span>
      </button>

      <div
        style={{
          height: height,
          transition: 'height 300ms ease-in-out',
        }}
        className="overflow-hidden"
      >
        <div ref={contentRef} className="px-4 pb-4">
          {children}
        </div>
      </div>
    </div>
  );
};

// Start of the main component body
const ProductDetailsTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SectionKey>("metal");
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(
    {
      metal: true,
      price: false,
      review: false,
    }
  );

  // Data for the specification grid
  const specs: { label: string; value: string }[] = [
    { label: "Karatage", value: "18k" },
    { label: "Meterial Color", value: "Yellow" },
    { label: "Gross Weight", value: "2.375" },
    { label: "Metal", value: "Gold" },
    { label: "Earring Hight", value: "0.91Cm" },
    { label: "No Of Diamonds", value: "16" },
    { label: "Diamond Clarity", value: "SI2" },
    { label: "Diamond Color", value: "G-H" },
    { label: "Gemstone 1", value: "ONYX(01)" },
  ];

  const brandColor = "text-[#7e013f]";
  const lightBg = "bg-[#FDF8F2]";
  const borderColor = "border-[#e9b87f]";
  const textGray = "text-gray-700";

  // Function to toggle accordion for mobile view
  const toggleAccordion = (section: SectionKey) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Content for the 'Metal Details' section
  const MetalDetailsContent = (
    <div className="space-y-4">
      <p className={`text-base sm:text-lg leading-relaxed ${textGray}`}>
        Kids will look Ravishing by pairing their Modern Wear with these Onyx
        Stone Diamond Stud Earrings Crafted in 18 Karat Yellow Gold. Stone
        Clarity SI2.
      </p>
      <p className={`text-base sm:text-lg leading-relaxed ${textGray}`}>
        Add shining excellence to your children's Modern Wear look with these
        Onyx Stone Diamond Stud Earrings. Make heads turn and feel ethereal.
      </p>

      {/* Specification Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-5 sm:gap-y-6 sm:gap-x-4 gap-2 ">
        {specs.map((spec, index) => (
          <div
            key={index}
            className="flex flex-col"
          >
            <span className={`text-base sm:text-2xl font-bold ${brandColor}`}>
              {spec.value}
            </span>
            <span className={`text-xs ${textGray} mt-1`}>{spec.label}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // ✅ Types for TabButton props
  interface TabButtonProps {
    name: SectionKey;
    label: string;
  }

  const TabButton: React.FC<TabButtonProps> = ({ name, label }) => {
    const isActive = activeTab === name;
    return (
      <button
        onClick={() => setActiveTab(name)}
        className={`flex-1 text-lg font-serif py-3 px-6 transition-colors  border-2 ${borderColor} rounded-t-2xl 
     ${
       isActive
         ? `${brandColor} ${lightBg} font-semibold shadow-md `
         : `text-gray-500 hover:text-[#7e013f]`
     }
     `}
      >
        {label}
      </button>
    );
  };

  // Tab content mapping
  const tabContent: Record<SectionKey, React.ReactNode> = {
    metal: MetalDetailsContent,
    price: <PriceBreakupContent />,
    review: <p className="text-gray-700">Content for Review will go here...</p>,
  };

  const tabsMap: { name: SectionKey; label: string }[] = [
    { name: "metal", label: "Metal Details" },
    { name: "price", label: "Price Breakup" },
    { name: "review", label: "Review" },
  ];

  return (
    <div className="w-full mx-auto">
      {/* 1. Large Screen Tab View */}
      <div className="hidden sm:block">
        <div className="flex justify-start  border-amber-200">
          {tabsMap.map((tab) => (
            <TabButton key={tab.name} name={tab.name} label={tab.label} />
          ))}
        </div>

        <div
          className={`p-8 mt-[-4px] border-2 ${borderColor}  border-t-0  ${lightBg}`}
        >
          {tabContent[activeTab]}
        </div>
      </div>

      {/* 2. Mobile Accordion View */}
      <div className="sm:hidden w-full">
        {tabsMap.map((tab) => (
          <AccordionItem
            key={tab.name}
            section={tab.name}
            label={tab.label}
            isOpen={openSections[tab.name]}
            onToggle={toggleAccordion}
            borderColor={borderColor}
            lightBg={lightBg}
            brandColor={brandColor}
          >
            {tabContent[tab.name]}
          </AccordionItem>
        ))}
      </div>
    </div>
  );
};

export default ProductDetailsTabs;