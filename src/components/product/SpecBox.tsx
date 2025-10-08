import React, { useRef, useState } from 'react';

interface SpecValue {
  main: string;
  sub?: string;
}

interface SpecBoxProps {
  title: string;
  value: SpecValue;
}

// Single SpecBox Component
const SpecBoxItem: React.FC<SpecBoxProps> = ({ title, value }) => (
  <div className="bg-[#FDF8F2] flex-shrink-0 flex flex-col w-40 lg:w-auto lg:flex-1 rounded-lg border border-amberCustom shadow-sm overflow-hidden">
    {/* Fixed Title Header */}
    <div className="bg-[#7e013f] text-white py-2 px-3 text-xs font-medium text-center">
      {title}
    </div>

    {/* Dynamic Content Area */}
    <div className="flex flex-col items-center justify-center p-2 ">
      <p className="text-base font-medium text-gray-800 text-center">{value.main}</p>
      {value.sub && <p className="text-xs text-gray-500 mt-1">{value.sub}</p>}
    </div>
  </div>
);

// SpecBox Container
const SpecBox: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const specs = [
    { title: 'Metal and Purity', value: { main: 'Gold 91.6', sub: '22k' } },
    { title: 'Weight', value: { main: 'Net 4.57gms', sub: 'Gross 4.60gms' } },
    { title: 'Size', value: { main: '22.6 mm' } },
    // { title: 'Length', value: { main: '45 mm' } },
    // { title: 'Width', value: { main: '12 mm' } },
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDown(true);
    scrollContainerRef.current.style.cursor = 'grabbing';
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDown(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseUp = () => {
    setIsDown(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDown || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="mb-6">
      {/* Mobile: Horizontal Scroll with Drag */}
      <div 
        ref={scrollContainerRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="lg:hidden flex gap-2 overflow-x-auto scrollbar-hide py-2 sm:px-2 select-none"
        style={{ cursor: 'grab' }}
      >
        {specs.map((spec, index) => (
          <SpecBoxItem key={index} title={spec.title} value={spec.value} />
        ))}
      </div>

      {/* Desktop: Grid Layout (No Scroll) */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-4">
        {specs.map((spec, index) => (
          <SpecBoxItem key={index} title={spec.title} value={spec.value} />
        ))}
      </div>
    </div>
  );
};

export default SpecBox;