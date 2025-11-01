"use client";

import { Shield, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

interface ComplianceStandard {
  id: string;
  name: string;
  description: string;
  passed: number;
  failed: number;
  total: number;
  icon: string;
  iconBg: string;
  lastTested: string;
}

const mockCompliance: ComplianceStandard[] = [
  {
    id: "1",
    name: "SOC 2",
    description: "Service Organization Control 2",
    passed: 0,
    failed: 0,
    total: 0,
    icon: "🔒",
    iconBg: "bg-blue-100",
    lastTested: "Not tested yet",
  },
  {
    id: "2",
    name: "PCI-DSS",
    description: "Payment Card Industry Data Security Standard",
    passed: 45,
    failed: 8,
    total: 53,
    icon: "💳",
    iconBg: "bg-teal-100",
    lastTested: "15 Dec 2024",
  },
  {
    id: "3",
    name: "ISO 27001",
    description: "Information Security Management",
    passed: 42,
    failed: 8,
    total: 50,
    icon: "🏢",
    iconBg: "bg-blue-100",
    lastTested: "10 Dec 2024",
  },
  {
    id: "4",
    name: "GDPR",
    description: "General Data Protection Regulation",
    passed: 50,
    failed: 2,
    total: 52,
    icon: "🇪🇺",
    iconBg: "bg-indigo-100",
    lastTested: "12 Dec 2024",
  },
  {
    id: "5",
    name: "HIPAA",
    description: "Health Insurance Portability and Accountability Act",
    passed: 38,
    failed: 8,
    total: 46,
    icon: "🏥",
    iconBg: "bg-cyan-100",
    lastTested: "8 Dec 2024",
  },
  {
    id: "6",
    name: "OWASP 2021",
    description: "Open Web Application Security Project",
    passed: 42,
    failed: 8,
    total: 50,
    icon: "↗️",
    iconBg: "bg-purple-100",
    lastTested: "5 Dec 2024",
  },
];

export default function CompliancePage() {
  const totalPassed = mockCompliance.reduce((sum, c) => sum + c.passed, 0);
  const totalFailed = mockCompliance.reduce((sum, c) => sum + c.failed, 0);
  const totalTests = mockCompliance.reduce((sum, c) => sum + c.total, 0);
  const complianceScore = totalTests > 0 ? Math.round((totalPassed / totalTests) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Compliance</h1>
        <p className="text-gray-600 mt-1">Track compliance with security standards and regulations</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Overall Score</p>
            <Shield className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{complianceScore}%</p>
          <p className="text-xs text-gray-500 mt-1">Compliance rate</p>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Tests Passed</p>
            <CheckCircle className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">{totalPassed}</p>
          <p className="text-xs text-gray-500 mt-1">Successful checks</p>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Tests Failed</p>
            <XCircle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">{totalFailed}</p>
          <p className="text-xs text-gray-500 mt-1">Needs attention</p>
        </div>

        <div className="bg-white p-6 rounded-xl border">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Standards</p>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{mockCompliance.length}</p>
          <p className="text-xs text-gray-500 mt-1">Monitored</p>
        </div>
      </div>

      {/* Compliance Standards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockCompliance.map((standard) => {
          const passRate = standard.total > 0
            ? Math.round((standard.passed / standard.total) * 100)
            : 0;

          return (
            <div key={standard.id} className="bg-white rounded-xl border p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${standard.iconBg} rounded-lg flex items-center justify-center text-2xl`}>
                    {standard.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{standard.name}</h3>
                    <p className="text-sm text-gray-600">{standard.description}</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              {standard.total > 0 ? (
                <>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Compliance Rate</span>
                      <span className={`text-sm font-semibold ${
                        passRate >= 80 ? "text-green-600" :
                        passRate >= 50 ? "text-orange-600" :
                        "text-red-600"
                      }`}>
                        {passRate}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          passRate >= 80 ? "bg-green-600" :
                          passRate >= 50 ? "bg-orange-600" :
                          "bg-red-600"
                        }`}
                        style={{ width: `${passRate}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-2xl font-bold text-green-600">{standard.passed}</p>
                        <p className="text-xs text-gray-500">Passed</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-red-600">{standard.failed}</p>
                        <p className="text-xs text-gray-500">Failed</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-gray-900">{standard.total}</p>
                        <p className="text-xs text-gray-500">Total</p>
                      </div>
                    </div>

                    <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors text-sm">
                      View Details
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-500 mb-4">No tests performed yet</p>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Start Compliance Test
                  </button>
                </div>
              )}

              {/* Last Tested */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-xs text-gray-500">
                  Last tested: <span className="font-medium text-gray-700">{standard.lastTested}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
