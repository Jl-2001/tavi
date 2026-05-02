"use client"

import { use, useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"


const mockRequests = [
  {
    id: 1,
    name: "Mac",
    priority: "CRITICAL",
    need: "Oxygen support + power outage",
    shelter: "North Community Shelter",
    distance: "2.1 miles away",
    status: "Needs responder review",
  },
  {
    id: 2,
    name: "Tory",
    priority: "HIGH",
    need: "Wheelchair accessible transport",
    shelter: "North Community Shelter",
    distance: "2.1 miles away",
    status: "Pending transport",
  },
  {
    id: 3,
    name: "Peter",
    priority: "MODERATE",
    need: "Pet friendly shelter",
    shelter: "Central High School Shelter",
    distance: "3.4 miles away",
    status: "Shelter available",
  },
];

export default function DashboardPage() {
    const [requests, setRequests] = useState([])

    const criticalCount= requests.filter((req) => req.priority === "CRITICAL").length
    const highCount = requests.filter((req) => req.priority === "HIGH").length
    const moderateCount = requests.filter((req) => req.priority === "MODERATE").length

    function clearRequests() {
        localStorage.removeItem("distressRequests")
        setRequests([])
        toast.info("All requests cleared")
    } 

    function dashBoard() {
        toast.success("dashboard")
        console.log("Location detected: 123 Main St, Anytown, USA")
    }

    function getPriorityStyles(priority) {
        switch (priority) {
            case "CRITICAL":
            return "bg-red-100 text-red-700";

            case "HIGH":
            return "bg-orange-100 text-orange-700";

            case "MODERATE":
            return "bg-yellow-100 text-yellow-700";

            default:
            return "bg-gray-100 text-gray-700";
        }
    }


    


    useEffect(() => {
        const savedRequests = JSON.parse(localStorage.getItem("distressRequests")) || [];
        setRequests(savedRequests)
    }, [])

    return (
    <main className="min-h-screen bg-slate-100 px-4 py-6">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
            Responder Dashboard
            </h1>

            <p className="mt-2 text-slate-600">
            Prioritized requests from residents needing accessible shelter support.
            </p>
        </div>

        <button
            onClick={clearRequests}
            className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
        >
            Clear Requests
        </button>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">Critical</p>
            <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">High</p>
            <p className="text-3xl font-bold text-orange-600">{highCount}</p>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow">
            <p className="text-sm text-slate-500">Moderate</p>
            <p className="text-3xl font-bold text-yellow-600">{moderateCount}</p>
          </div>
        </div>

        <div className="space-y-4">
            {requests.map((req) => (
                 <div key={req.id} className="rounded-2xl bg-white p-5 shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {req.name}
                  </h2>
                  <p className="mt-1 text-slate-600">{req.need}</p>
                </div>

                {req.aiExplanation && (
                <div className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                    <span className="font-semibold">AI Reasoning:</span>{" "}
                    {req.aiExplanation}
                </div>
                )}

                <span  className={`rounded-full px-3 py-1 text-xs font-bold ${getPriorityStyles(
                    req.priority
                )}`}>
                  {req.priority}
                </span>
              </div>

              <div className="mt-4 grid gap-2 text-sm text-slate-700 md:grid-cols-3">
                <p>
                  <span className="font-semibold">Shelter:</span>{" "}
                  {req.shelter}
                </p>
                <p>
                  <span className="font-semibold">Distance:</span>{" "}
                  {req.distance}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {req.status}
                </p>
              </div>
            </div>
            ))}
        </div>
    </div>

    </main>
  );
}

// what this app does




// --------------------------------
//  ShelterMatch Responder Dashboard
// --------------------------------

// [ CRITICAL ]
// Oxygen Support Needed
// North Community Shelter
// 2.1 miles away

// [ HIGH ]
// Wheelchair + Transportation
// Central High School Shelter

// [ MODERATE ]
// Pet Friendly Shelter Requested
// --------------------------------












//
// Medical / Accessibility Needs:
// ☑ Oxygen
// ☑ Wheelchair
// ☐ Medication Refrigeration
// ☐ Pet Friendly
// ☐ Transportation Needed

// [ Find Safe Shelter ]

// --------------------------------
//  Recommended Shelter
// --------------------------------

// North Community Shelter
// 2.1 miles away
// ✓ Generator
// ✓ ADA Accessible
// ✓ Medical Support

// Priority: CRITICAL