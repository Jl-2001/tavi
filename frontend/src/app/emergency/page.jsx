"use client"


import { useEffect, useState } from "react"
import { toast, ToastContainer } from "react-toastify"



const shelters = [
  {
    id: 1,
    name: "North Community Shelter",
    distance: "2.1 miles away",
    features: ["Generator", "ADA Accessible", "Medical Support"],
    priority: "Best Match",
    supports: {
      oxygen: true,
      wheelchair: true,
      refrigeration: true,
      pets: false,
      transportation: true,
    },
  },
  {
    id: 2,
    name: "Central High School Shelter",
    distance: "3.4 miles away",
    features: ["Wheelchair Access", "Pet Friendly"],
    priority: "Good Option",
    supports: {
      oxygen: false,
      wheelchair: true,
      refrigeration: false,
      pets: true,
      transportation: false,
    },
  },
];

export default function EmergencyPage() {
    const [location, setLocation] = useState(null);
    const [needs, setNeeds] = useState({  oxygen: false, wheelchair: false, refrigeration: false, pets: false, transportation: false,})

    const [isOnline, setIsOnline] = useState(true)



    
    function detectLocation() {
        if (!navigator.geolocation) {
            toast.error("Geolocation is not supported by your browser.")
            return;
        }

        toast.info("Detecting your location...");

        navigator.geolocation.getCurrentPosition((position) => {
            console.log("Latitude:", position.coords.latitude);
            console.log("Longitude:", position.coords.longitude);
            toast.success("Location detected successfully!");
            setLocation({
                latitude: position.coords.latitude,
                longitude: position.coords.longitude
            });
        }, (error) => {
            console.error("Error detecting location:", error);
            toast.error("Failed to detect location. Please allow location access");
        }
    )

    }

    function toggleNeed(need) {
        setNeeds((prev) => ({
            ...prev,
            [need]: !prev[need]
        }))
    }

    const selectedNeeds = Object.keys(needs).filter((need) => needs[need])
    const matchingShelters = shelters.filter((shelter) => {
        if (selectedNeeds.length === 0 ) return true; 
        return selectedNeeds.every((need) => shelter.supports[need])
    })


    const getPriority = () => {
        if (needs.oxygen || needs.refrigeration) {
             return {
            level: "CRITICAL",
            message: "Power-dependent medical or medication support may be needed.",
            color: "bg-red-100 text-red-800 border-red-200",
            };
        }
        if (needs.transportation || needs.wheelchair) {
            return {
            level: "HIGH",
            message: "Mobility or transportation support may be needed.",
            color: "bg-orange-100 text-orange-800 border-orange-200",
            };
        }
        return {
            level: "MODERATE",
            message: "Shelter recommendation based on selected accessibility needs.",
            color: "bg-yellow-100 text-yellow-800 border-yellow-200",
        };
    }

    const priority = getPriority();
    
    function getAiExplanation() {
        if (needs.oxygen) {
            return "Power-dependent oxygen support detected. Recommend a generator-equipped shelter immediately.";
        }

        if (needs.refrigeration) {
            return "Medication refrigeration selected. Recommend shelter with reliable power or medical support.";
        }

        if (needs.transportation) {
            return "Transportation support needed. Responders should prioritize mobility assistance.";
        }

        if (needs.wheelchair) {
            return "Wheelchair access selected. Recommend ADA-accessible shelter.";
        }

        if (needs.pets) {
            return "Pet-friendly shelter requested. Match resident with shelters that allow pets.";
        }

        return "Shelter recommendation is based on selected accessibility needs.";
        }

    function submitDistressRequest() {
        if(!location){
            toast.error("Please detect your location first.");
            return;
        }
        const request = {
            id: Date.now(),
            name: "Resident",
            priority: priority.level,
            need: selectedNeeds.length > 0 ? selectedNeeds.join(", ") : "General shelter help",
            shelter: matchingShelters[0]?.name || "No exact shelter match",
            distance: matchingShelters[0]?.distance || "Unknown",
            status: "Needs responder review",
            location,
            createdAt: new Date().toLocaleString(),
            aiExplanation: getAiExplanation(),
        }
        const existingRequests = JSON.parse(localStorage.getItem("distressRequests")) || [];
        localStorage.setItem("distressRequests", JSON.stringify([request, ...existingRequests])
        );  
        toast.success("Distress request sent to responder dashboard!");

    }



    useEffect(() => {
        setIsOnline(navigator.onLine)

        function handleOnline() {
            setIsOnline(true)
            toast.info("You are back online. Shelter recommendations updated.")
        }
        function handleOffline() {
            setIsOnline(false)
            toast.warn("You are offline. Shelter recommendations may be outdated.")
        }

        window.addEventListener("online", handleOnline)
        window.addEventListener("offline", handleOffline)

        return () => {
            window.removeEventListener("online", handleOnline)
            window.removeEventListener("offline", handleOffline)
        }
    }, [])






    return (
    <main className="min-h-screen bg-orange-50 flex items-center justify-center px-4 py-6">
      <ToastContainer position="top-center" />
        

      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg space-y-5">
       

        <div>
            <h1 className="text-2xl font-bold">ShelterMatch AI</h1>
            <p className="text-gray-600 mt-2">
            Find the safest accessible shelter during emergencies and disasters.
            </p>
        </div>
         <div
        className={`rounded-xl border p-3 text-sm font-medium ${
            isOnline
            ? "border-green-200 bg-green-50 text-green-800"
            : "border-yellow-200 bg-yellow-50 text-yellow-800"
        }`}
        >
        {isOnline
            ? "Online: live request submission available"
            : "Offline: request will be saved locally until connection returns"}
        </div>

      <button
        onClick={detectLocation}
        className="rounded-lg bg-black px-4 py-2 text-white cursor-pointer hover:bg-gray-800"
      >
        Detect Location
      </button>
      {location && (
        


        
          <>
          {matchingShelters.length > 0 && (
            <h2 className="text-lg font-semibold text-gray-900">
            Recommended Shelters
            </h2>
        )}

    {matchingShelters.map((shelter) => (
      <div key={shelter.id} className="rounded-xl bg-blue-100 p-4">

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3>{shelter.name}</h3>
            <p>{shelter.distance}</p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            {shelter.priority}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {shelter.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue-700"
            >
              {feature}
            </span>
          ))}
        </div>

      </div>
    ))}


    {location && matchingShelters.length === 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="font-semibold text-red-800">
            No exact shelter match found
            </p>
            <p className="mt-1 text-sm text-red-700">
            We recommend contacting emergency responders for transportation or
            specialized support.
            </p>
        </div>
    )}

  </>
      )}

        <div className="rounded-xl bg-orange-100 p-4">
        <p className="text-sm text-gray-700">
            Your location is used to recommend nearby accessible shelters with
            medical and mobility support.
        </p>        
        </div>

        <div className="space-y-3">
            <h2 className="text-lg font-semibold">
                Accessibility & Emergency Needs
            </h2>

            <div className="flex flex-col gap-2">

            <label className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={needs.oxygen}
                onChange={() => toggleNeed("oxygen")}
            />
            Oxygen Support
            </label>

            <label className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={needs.wheelchair}
                onChange={() => toggleNeed("wheelchair")}
            />
            Wheelchair Accessible
            </label>

            <label className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={needs.refrigeration}
                onChange={() => toggleNeed("refrigeration")}
            />
            Medication Refrigeration
            </label>

            <label className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={needs.pets}
                onChange={() => toggleNeed("pets")}
            />
            Pet Friendly Shelter
            </label>

            <label className="flex items-center gap-2">
            <input
                type="checkbox"
                checked={needs.transportation}
                onChange={() => toggleNeed("transportation")}
            />
            Transportation Needed
            </label>

        </div>

        </div>

        {selectedNeeds.length > 0 && (
        <div className={`rounded-xl border p-4 ${priority.color}`}>
            <p className="text-sm font-bold">AI Triage: {priority.level}</p>
            <p className="mt-1 text-sm">{priority.message}</p>
        </div>
        )}
        {selectedNeeds.length > 0 && location && (
              <button
                onClick={submitDistressRequest}
                className="w-full rounded-xl bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700"
            >
                Send Distress Request
            </button>
        )}
        
    </div>


    </main>
  );
}