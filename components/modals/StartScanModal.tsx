"use client";

import { useState } from "react";
import { X, Search, Plus } from "lucide-react";

interface Target {
  id: string;
  name: string;
  type: "API" | "Web App" | "Others";
  organization: string;
  icon: string;
  selected: boolean;
}

const mockTargets: Target[] = [
  {
    id: "1",
    name: "API Scanner Demo API Target 2",
    type: "API",
    organization: "demo's Organization",
    icon: "🔧",
    selected: false,
  },
  {
    id: "2",
    name: "Demo Web App",
    type: "Web App",
    organization: "demo's Organization",
    icon: "💬",
    selected: false,
  },
  {
    id: "3",
    name: "Demo API",
    type: "API",
    organization: "demo's Organization",
    icon: "🔧",
    selected: false,
  },
  {
    id: "4",
    name: "Demo firewall config review",
    type: "Others",
    organization: "demo's Organization",
    icon: "📋",
    selected: false,
  },
  {
    id: "5",
    name: "Demo Source Code Project",
    type: "Others",
    organization: "Source's Workspace",
    icon: "📋",
    selected: false,
  },
];

interface StartScanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StartScanModal({ isOpen, onClose }: StartScanModalProps) {
  const [step, setStep] = useState(1);
  const [scanType, setScanType] = useState<"manual" | "automated">("manual");
  const [targets, setTargets] = useState<Target[]>(mockTargets);
  const [selectedTargets, setSelectedTargets] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const toggleTarget = (targetId: string) => {
    setSelectedTargets((prev) =>
      prev.includes(targetId) ? prev.filter((id) => id !== targetId) : [...prev, targetId]
    );
  };

  const filteredTargets = targets.filter((t) =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = () => {
    // Ici on enverrait les données à l'admin
    console.log({
      scanType,
      selectedTargets,
      formData: {
        // Les données du formulaire seraient ici
      },
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                {step === 1 ? "Manual Pentest" : "Select Targets to Scan"}
              </h2>
              {step === 1 && (
                <p className="text-sm text-gray-600 mt-1">
                  Manual Pentest by security experts blends automated vulnerability scanning with
                  offensive testing by our pentesters. It takes a few weeks and targets business logic
                  vulnerabilities, privilege escalation, authentication flaws, and more.
                </p>
              )}
              {step === 2 && (
                <p className="text-sm text-gray-600 mt-1">
                  Select one or more targets for which the scan need to be started
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {step === 1 && (
            <div className="space-y-6">
              {/* Scan Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Select Scan Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setScanType("manual")}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      scanType === "manual"
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          scanType === "manual"
                            ? "border-blue-600 bg-blue-600"
                            : "border-gray-300"
                        }`}
                      >
                        {scanType === "manual" && (
                          <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                      <span className="font-semibold">Manual Pentest</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      Expert-led testing with automated scanning
                    </p>
                  </button>

                  <button
                    onClick={() => setScanType("automated")}
                    className={`p-4 border-2 rounded-lg text-left transition-all ${
                      scanType === "automated"
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          scanType === "automated"
                            ? "border-blue-600 bg-blue-600"
                            : "border-gray-300"
                        }`}
                      >
                        {scanType === "automated" && (
                          <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                      <span className="font-semibold">Automated Scan</span>
                    </div>
                    <p className="text-sm text-gray-600">Fast automated vulnerability scanning</p>
                  </button>
                </div>
              </div>

              {/* Pentest Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pentest Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="E.g., Q4 Security Assessment"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Add any specific requirements or areas of focus..."
                  rows={4}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date (Optional)
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter email or target name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Filters */}
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Type</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Workspace</span>
                </button>
              </div>

              {/* Targets List */}
              <div className="space-y-2">
                {filteredTargets.map((target) => (
                  <label
                    key={target.id}
                    className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTargets.includes(target.id)}
                      onChange={() => toggleTarget(target.id)}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                      {target.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{target.name}</h4>
                      <p className="text-sm text-gray-500">
                        {target.type} • {target.organization}
                      </p>
                    </div>
                  </label>
                ))}
              </div>

              {filteredTargets.length > 5 && (
                <button className="w-full py-2 text-blue-600 hover:text-blue-700 font-medium">
                  ... Load more
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-6 py-2 border rounded-lg hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <div className="flex items-center gap-3">
            {step === 2 && (
              <button
                onClick={() => setStep(1)}
                className="px-6 py-2 border rounded-lg hover:bg-white transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={() => (step === 1 ? setStep(2) : handleSubmit())}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              {step === 1 ? "Next: Select Targets" : `Start Scan (${selectedTargets.length})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
