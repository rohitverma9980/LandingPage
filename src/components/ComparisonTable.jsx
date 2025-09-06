import React from "react";

const features = [
  {
    name: "Child-Friendly Guided Meditations",
    mindery: "✅ Story-based, fun & short",
    other: "❌ Generic adult content",
  },
  {
    name: "Safe & Ad-Free Environment",
    mindery: "✅ 100% secure for kids",
    other: "❌ Ads & distractions",
  },
  {
    name: "Age-Specific Programs",
    mindery: "✅ Tailored for 4–14",
    other: "❌ One-size-fits-all",
  },
  {
    name: "Parent & Teacher Support",
    mindery: "✅ Guides, printables, progress insights",
    other: "❌ Limited or none",
  },
];

function ComparisonTable() {
  return (
    <section className="bg-white py-16 md:px-18">
      <div className="container mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8 text-center">
          Why Choose Mindery Kids Over Others?
        </h2>
        <div className="overflow-x-auto mb-16">
          <table className="min-w-full bg-white rounded-2xl shadow border border-gray-200">
            <thead className="bg-violet-50">
              <tr>
                <th className="py-3 px-4 text-left font-bold text-gray-700">
                  Feature
                </th>
                <th className="py-3 px-4 text-center font-bold text-purple-700">
                  Mindery Kids
                </th>
                <th className="py-3 px-4 text-center font-bold text-gray-500">
                  Other Apps
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((f, i) => (
                <tr key={i} className="border-t">
                  <td className="py-3 px-4 text-gray-800 font-medium">
                    {f.name}
                  </td>
                  <td className="py-3 px-4 text-center">{f.mindery}</td>
                  <td className="py-3 px-4 text-center">{f.other}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default ComparisonTable;
