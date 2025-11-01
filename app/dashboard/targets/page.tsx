"use client";

import { Search, ArrowUpDown, Filter, Users, Settings, Play, FileText, Shield, AlertTriangle } from "lucide-react";

interface Target {
  id: string;
  name: string;
  type: "API" | "Web App" | "API";
  date: string;
  status: "Pending Verification" | "Pending Setup" | "Active";
  icon: string;
}

const mockTargets: Target[] = [
  {
    id: "#1b3c",
    name: "Demo's Target A",
    type: "Web App",
    date: "24 Sep 2024, 11:18 pm",
    status: "Pending Verification",
    icon: "💬",
  },
  {
    id: "#685a",
    name: "Demo's Target B",
    type: "Web App",
    date: "5 Jun 2024, 12:36 am",
    status: "Pending Setup",
    icon: "💬",
  },
  {
    id: "#55e6",
    name: "API Scanner Demo API Target 2",
    type: "API",
    date: "19 Dec 2024, 10:01 am",
    status: "Active",
    icon: "🔧",
  },
  {
    id: "#e7cc",
    name: "Demo Web App",
    type: "Web App",
    date: "27 Jun 2024, 05:44 pm",
    status: "Active",
    icon: "💬",
  },
  {
    id: "#7e6e",
    name: "Demo API",
    type: "API",
    date: "12 Jun 2024, 02:18 pm",
    status: "Active",
    icon: "🔧",
  },
];

const getStatusButton = (status: string) => {
  if (status === "Pending Verification") {
    return (
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
        Start Verification →
      </button>
    );
  }
  if (status === "Pending Setup") {
    return (
      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
        Setup Target →
      </button>
    );
  }
  return (
    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2">
      <Play className="w-4 h-4" />
      Scan
    </button>
  );
};

export default function TargetsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Targets</h1>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by target name or email..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Filter buttons */}
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <ArrowUpDown className="w-4 h-4" />
            <span className="text-sm">Sort by</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
            <span className="text-sm">Type</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-sm">State</span>
          </button>

          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-sm">Verification Status</span>
          </button>
        </div>
      </div>

      {/* Targets List */}
      <div className="space-y-6">
        {/* Pending Verification */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <h2 className="text-lg font-semibold">Pending Verification</h2>
            <span className="text-gray-500">1</span>
          </div>

          <div className="bg-white rounded-xl border p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">
                  {mockTargets[0].icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{mockTargets[0].name}</h3>
                  <p className="text-sm text-gray-500">{mockTargets[0].id} · {mockTargets[0].date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Invite Members
                </button>
                {getStatusButton(mockTargets[0].status)}
              </div>
            </div>
          </div>
        </div>

        {/* Pending Setup */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <h2 className="text-lg font-semibold">Pending Setup</h2>
            <span className="text-gray-500">1</span>
          </div>

          <div className="bg-white rounded-xl border p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">
                  {mockTargets[1].icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{mockTargets[1].name}</h3>
                  <p className="text-sm text-gray-500">{mockTargets[1].id} · {mockTargets[1].date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Invite Members
                </button>
                {getStatusButton(mockTargets[1].status)}
              </div>
            </div>
          </div>
        </div>

        {/* Active Targets */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h2 className="text-lg font-semibold">Active Targets</h2>
            <span className="text-gray-500">11</span>
          </div>

          <div className="space-y-4">
            {mockTargets.slice(2).map((target) => (
              <div key={target.id} className="bg-white rounded-xl border p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                      {target.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{target.name}</h3>
                      <p className="text-sm text-gray-500">{target.id} · {target.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {getStatusButton(target.status)}
                    
                    <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
                      <FileText className="w-4 h-4 text-gray-600" />
                    </button>

                    <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
                      <Shield className="w-4 h-4 text-gray-600" />
                    </button>

                    <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
                      <Shield className="w-4 h-4 text-gray-600" />
                    </button>

                    <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
                      <AlertTriangle className="w-4 h-4 text-gray-600" />
                    </button>

                    <button className="p-2 border rounded-lg hover:bg-gray-50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
