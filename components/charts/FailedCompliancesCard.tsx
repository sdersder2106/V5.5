"use client";

import { Shield, AlertCircle } from "lucide-react";
import { useState } from "react";

interface ComplianceItem {
  name: string;
  count: number;
  icon: string;
  iconBg: string;
}

const complianceData: ComplianceItem[] = [
  { name: "SOC 2", count: 0, icon: "🔒", iconBg: "bg-blue-100" },
  { name: "PCI-DSS", count: 8, icon: "💳", iconBg: "bg-teal-100" },
  { name: "ISO 27001", count: 8, icon: "🏢", iconBg: "bg-blue-100" },
  { name: "GDPR", count: 2, icon: "🇪🇺", iconBg: "bg-indigo-100" },
  { name: "HIPAA", count: 8, icon: "🏥", iconBg: "bg-cyan-100" },
  { name: "OWASP 2021", count: 8, icon: "↗️", iconBg: "bg-purple-100" },
];

const filterOptions = ["Today", "Last day", "Last week", "Last month", "Last year"];

export default function FailedCompliancesCard() {
  const [selectedFilter, setSelectedFilter] = useState("Last month");
  const [isOpen, setIsOpen] = useState(false);

  const totalFailed = complianceData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="bg-white p-6 rounded-xl border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Shield className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold">Failed Compliances</h3>
          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
            {totalFailed}
          </span>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm text-gray-700">{selectedFilter}</span>
            <svg
              className={`w-4 h-4 text-gray-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setSelectedFilter(option);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                    selectedFilter === option ? "bg-blue-50 text-blue-600" : "text-gray-700"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Compliance Grid */}
      <div className="grid grid-cols-2 gap-4">
        {complianceData.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className={`w-12 h-12 ${item.iconBg} rounded-full flex items-center justify-center text-2xl`}>
              {item.icon}
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{item.count}</p>
              <p className="text-sm text-gray-600">{item.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
