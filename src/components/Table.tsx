import { useEffect, useState } from "react";
import type { shipmentType } from "../utils/global";

type propsType = {
  allShipments: shipmentType[];
  deleteShipment: (index: number) => void;
  updateShipment: (index: number) => void;
};

export default function Table({
  allShipments,
  deleteShipment,
  updateShipment,
}: propsType) {
  const [numberOfCity, setNumberOfCity] = useState<number>(0);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    let allCity: any;
    allCity = allShipments.map((item) => item.city);
    allCity = new Set([...allCity]);
    setNumberOfCity(allCity.size);
  }, [allShipments]);

  const filterShipments = allShipments.filter((item) => {
    return (
      item.fName.toLowerCase().includes(search.toLowerCase()) ||
      item.lName.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.city.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 mb-20">
      <div className="text-center mb-10 mt-10">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2 uppercase">
          Logistics Console
        </h1>
        <p className="text-gray-600 text-lg">Master Shipment Records Management</p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-50 transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Total Records</p>
              <p className="text-3xl font-bold text-gray-800">{allShipments.length}</p>
            </div>
            <div className="bg-blue-100 rounded-full p-3 text-xl font-bold text-blue-600">📦</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-50 transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Male Reps</p>
              <p className="text-3xl font-bold text-gray-800">
                {allShipments.filter((s) => s.gender === "Male").length}
              </p>
            </div>
            <div className="bg-indigo-100 rounded-full p-3 text-xl font-bold text-indigo-600">👤</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-50 transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Female Reps</p>
              <p className="text-3xl font-bold text-gray-800">
                {allShipments.filter((s) => s.gender === "Female").length}
              </p>
            </div>
            <div className="bg-purple-100 rounded-full p-3 text-xl font-bold text-purple-600">👩‍💼</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-50 transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Service Hubs</p>
              <p className="text-3xl font-bold text-gray-800">{numberOfCity}</p>
            </div>
            <div className="bg-green-100 rounded-full p-3 text-xl font-bold text-green-600">📍</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md mb-8 p-4 border border-gray-100">
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search by name, email or city..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all text-sm"
          />
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-blue-600 to-indigo-600">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">ID</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">Representative</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">Contact</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">Gender</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">Premium Services</th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-white uppercase tracking-widest">Location</th>
                <th className="px-6 py-4 text-center text-[10px] font-bold text-white uppercase tracking-widest">Actions</th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-100">
              {filterShipments.map((item, index) => (
                <tr key={index} className="hover:bg-blue-50/50 transition duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-400">#{index + 1}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-bold">
                    {item.fName} {item.lName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <p className="text-blue-600 font-medium">{item.email}</p>
                    <p className="text-gray-400 text-xs">{item.phone}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-[10px] font-black rounded uppercase ${
                        item.gender === "Male" ? "bg-indigo-50 text-indigo-600" : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      {item.gender}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {item.hobby.map((h, i) => (
                        <span key={i} className="bg-gray-100 text-[10px] px-1.5 py-0.5 rounded border border-gray-200 text-gray-600">
                          {h}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <p className="font-medium truncate max-w-[150px]">{item.address}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">
                      {item.city} • {item.postal}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center justify-center space-x-3">
                      <button
                        onClick={() => updateShipment(index)}
                        className="text-blue-500 hover:text-blue-700 transition p-1 hover:bg-blue-100 rounded"
                        title="Edit Record"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteShipment(index)}
                        className="text-red-400 hover:text-red-600 transition p-1 hover:bg-red-50 rounded"
                        title="Delete Record"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filterShipments.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-20 text-center text-gray-400 italic">
                    No shipment records found...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}