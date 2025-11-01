"use client";

import { Search, ArrowUpDown, Filter, Download, Eye, FileText } from "lucide-react";

interface Report {
  id: string;
  title: string;
  pentest: string;
  version: number;
  date: string;
  createdBy: string;
  fileSize: string;
  status: "Final" | "Draft";
}

const mockReports: Report[] = [
  {
    id: "1",
    title: "Q4 Security Assessment Report",
    pentest: "Manual Pentest - Q4 2024",
    version: 2,
    date: "15 Dec 2024, 10:30 AM",
    createdBy: "John Doe",
    fileSize: "2.4 MB",
    status: "Final",
  },
  {
    id: "2",
    title: "API Security Audit",
    pentest: "Automated Scan - API",
    version: 1,
    date: "10 Dec 2024, 03:15 PM",
    createdBy: "Jane Smith",
    fileSize: "1.8 MB",
    status: "Final",
  },
  {
    id: "3",
    title: "Web Application Penetration Test",
    pentest: "Manual Test",
    version: 3,
    date: "5 Dec 2024, 09:20 AM",
    createdBy: "Mike Johnson",
    fileSize: "3.1 MB",
    status: "Final",
  },
  {
    id: "4",
    title: "Infrastructure Security Review",
    pentest: "Manual Pentest - Infrastructure",
    version: 1,
    date: "1 Dec 2024, 11:45 AM",
    createdBy: "Sarah Williams",
    fileSize: "2.7 MB",
    status: "Draft",
  },
  {
    id: "5",
    title: "Mobile App Security Assessment",
    pentest: "Manual Test - Mobile",
    version: 2,
    date: "28 Nov 2024, 02:30 PM",
    createdBy: "David Brown",
    fileSize: "1.9 MB",
    status: "Final",
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600 mt-1">Download and manage penetration test reports</p>
        </div>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Generate New Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-sm">Sort by</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Pentest</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-sm">Date Range</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-sm">Status</span>
          </button>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Pentest
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Version
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  File Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockReports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{report.title}</p>
                        <p className="text-xs text-gray-500">PDF Document</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {report.pentest}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span className="font-medium">v{report.version}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {report.date}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {report.createdBy}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {report.fileSize}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        report.status === "Final"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Preview">
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                        <Download className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border">
          <p className="text-sm text-gray-600 mb-1">Total Reports</p>
          <p className="text-3xl font-bold text-gray-900">24</p>
        </div>
        <div className="bg-white p-6 rounded-xl border">
          <p className="text-sm text-gray-600 mb-1">This Month</p>
          <p className="text-3xl font-bold text-gray-900">8</p>
        </div>
        <div className="bg-white p-6 rounded-xl border">
          <p className="text-sm text-gray-600 mb-1">Final Reports</p>
          <p className="text-3xl font-bold text-green-600">20</p>
        </div>
        <div className="bg-white p-6 rounded-xl border">
          <p className="text-sm text-gray-600 mb-1">Draft Reports</p>
          <p className="text-3xl font-bold text-yellow-600">4</p>
        </div>
      </div>
    </div>
  );
}
