import React from "react";
import disclaimerData from "@/data/disclaimer.json";

const DisclaimerPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 sm:px-8 text-black">
      <h1 className="text-3xl font-bold mb-4">{disclaimerData.title}</h1>
      <p className="text-sm text-gray-500 mb-8">
        Last Updated: {disclaimerData.lastUpdated}
      </p>

      {disclaimerData.sections.map((section, index) => (
        <div key={index} className="mb-6">
          <h2 className="text-xl font-semibold mb-2">{section.heading}</h2>
          <p className="text-gray-700">{section.content}</p>
        </div>
      ))}
    </div>
  );
};

export default DisclaimerPage;
