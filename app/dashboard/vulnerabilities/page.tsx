"use client";

import { useState } from "react";
import { Search, ArrowUpDown, Filter, User, AlertCircle, MoreHorizontal } from "lucide-react";

interface Vulnerability {
  id: string;
  severity: "Critical" | "Medium" | "High" | "Low";
  name: string;
  pentestScan: string;
  createdAt: string;
  target: string;
  riskScore: number;
  reporter: { name: string; avatar?: string };
  assignee: { name: string; avatar?: string };
  status: "Unsolved" | "Under Review" | "Solved";
}

const mockVulnerabilities: Vulnerability[] = [
  {
    id: "#fd1d",
    severity: "Critical",
    name: "CouchDB Publicly Accessible",
    pentestScan: "",
    createdAt: "3 Jan, 4:24 PM",
    target: "",
    riskScore: 9.2,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Unsolved",
  },
  {
    id: "#5129",
    severity: "Critical",
    name: "CouchDB Publicly Accessible",
    pentestScan: "",
    createdAt: "28 Jan, 12:06...",
    target: "",
    riskScore: 9,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Unsolved",
  },
  {
    id: "#58eb",
    severity: "Critical",
    name: "SSH Authorized Key Disclosure",
    pentestScan: "Automated Scan - 2...",
    createdAt: "26 Dec, 2:29 ...",
    target: "",
    riskScore: 9,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Unsolved",
  },
  {
    id: "#1a8c",
    severity: "Critical",
    name: "Unauthorised SSRF on Gitlab",
    pentestScan: "",
    createdAt: "18 Dec, 11:15 ...",
    target: "",
    riskScore: 8.9,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Unsolved",
  },
  {
    id: "#65a7",
    severity: "Critical",
    name: "Unauthorised SSRF on Gitlab",
    pentestScan: "",
    createdAt: "12 Nov, 10:31 ...",
    target: "",
    riskScore: 8.9,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Unsolved",
  },
  {
    id: "#5331",
    severity: "Medium",
    name: "Security Group Allows Plaintext Protocol Access",
    pentestScan: "Manual Pentest - 26...",
    createdAt: "23 Jan, 2:35 ...",
    target: "",
    riskScore: 10,
    reporter: { name: "John Doe" },
    assignee: { name: "Jane Smith" },
    status: "Under Review",
  },
];

const getSeverityColor = (severity: string) => {
  const colors = {
    Critical: "bg-red-600 text-white",
    High: "bg-orange-500 text-white",
    Medium: "bg-orange-400 text-white",
    Low: "bg-blue-500 text-white",
  };
  return colors[severity as keyof typeof colors] || "bg-gray-500 text-white";
};

const getStatusColor = (status: string) => {
  const colors = {
    Unsolved: "text-red-600",
    "Under Review": "text-orange-600",
    Solved: "text-green-600",
  };
  return colors[status as keyof typeof colors] || "text-gray-600";
};

export default function VulnerabilitiesPage() {
  const [selectedVuln, setSelectedVuln] = useState<Vulnerability | null>(null);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Vulnerabilities</h1>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <span className="text-gray-600">Help</span>
          </button>
          <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
            <span className="text-gray-600">Manage targets</span>
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Start a Scan
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for vulnerabilities"
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Filter buttons */}
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-sm">Sort by</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <User className="w-4 h-4" />
            <span className="text-sm">Assigned To</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <User className="w-4 h-4" />
            <span className="text-sm">Reported By</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">Severity</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Status</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-sm">Pentest/Scan</span>
          </button>
        </div>
      </div>

      {/* Vulnerabilities Table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        {/* Status Groups */}
        <div className="border-b">
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full"></span>
              <span className="font-semibold">Unsolved</span>
              <span className="text-gray-500">8627</span>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input type="checkbox" className="rounded" />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vulnerability Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pentest/Scan
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created At
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Target
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reporter
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assignee
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockVulnerabilities.slice(0, 5).map((vuln) => (
                <tr
                  key={vuln.id}
                  onClick={() => setSelectedVuln(vuln)}
                  className="hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" className="rounded" />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vuln.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(vuln.severity)}`}>
                      {vuln.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {vuln.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs">
                      {vuln.pentestScan || "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {vuln.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-xs">
                      {vuln.target || "-"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex items-center gap-1">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                      <span className="font-medium">{vuln.riskScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Load More */}
        <div className="p-4 text-center border-t">
          <button className="text-blue-600 hover:text-blue-700 font-medium">
            ... Load more
          </button>
        </div>

        {/* Other Status Groups */}
        <div className="border-t">
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-600 rounded-full"></span>
              <span className="font-semibold">Under Review</span>
              <span className="text-gray-500">2058</span>
            </div>
          </div>
        </div>

        <div className="border-t">
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
              <span className="font-semibold">Solved</span>
              <span className="text-gray-500">8</span>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {selectedVuln && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
          onClick={() => setSelectedVuln(null)}
        >
          <div
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal content will be added in the next component */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">{selectedVuln.name}</h2>
              <p className="text-gray-600">Vulnerability details will appear here...</p>
              <button
                onClick={() => setSelectedVuln(null)}
                className="mt-4 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
