import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { shipmentType } from "../utils/global";

type propsType = {
  allShipments: shipmentType[];
  setAllShipments: (value: React.SetStateAction<shipmentType[]>) => void;
  editShipment: shipmentType | undefined;
  editIndex: number | null;
  setEditIndex: (value: React.SetStateAction<number | null>) => void;
};

export default function Form({
  allShipments,
  setAllShipments,
  editShipment,
  editIndex,
  setEditIndex,
}: propsType) {
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [hobby, setHobby] = useState<string[]>([]);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [error, setError] = useState<any>({});

  const shippingServices = ["Express Delivery", "Insurance", "Fragile Handling", "Signature Req.", "Overnight"];

  useEffect(() => {
    localStorage.setItem("shipments", JSON.stringify(allShipments));
  }, [allShipments]);

  useEffect(() => {
    if (editShipment) {
      setFName(editShipment.fName);
      setLName(editShipment.lName);
      setEmail(editShipment.email);
      setPhone(editShipment.phone);
      setGender(editShipment.gender);
      setHobby(editShipment.hobby);
      setAddress(editShipment.address);
      setCity(editShipment.city);
      setPostal(editShipment.postal);
    }
  }, [editShipment]);

  const handleServiceChange = (event: any) => {
    const data = event.target.value;
    const isChecked = event.target.checked;
    if (isChecked) {
      setHobby((prev) => [...prev, data]);
    } else {
      setHobby((prev) => prev.filter((h) => h !== data));
    }
  };

  const validation = () => {
    let newError: any = {};
    if (!fName) newError.fname = "First Name is required";
    if (!lName) newError.lname = "Last Name is required";
    if (!/^\S+@\S+\.\S+$/.test(email)) newError.email = "Invalid email";
    if (phone.length < 10) newError.phone = "Invalid phone number";
    if (!gender) newError.gender = "Representative gender required";
    if (hobby.length === 0) newError.services = "Select at least one service";
    if (!address) newError.address = "Origin address required";
    if (!city) newError.city = "City required";
    if (!postal) newError.postal = "Postal code required";

    setError(newError);
    return Object.keys(newError).length;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (validation() !== 0) return;

    const shipmentData: shipmentType = { fName, lName, email, phone, gender, hobby, address, city, postal };

    if (editIndex !== null) {

      let updateShipment = [...allShipments];
      updateShipment[editIndex] = shipmentData;
      setAllShipments(updateShipment);
      setEditIndex(null);
      toast.success("Shipment updated successfully!");
    } else {

      setAllShipments((prev) => [...prev, shipmentData]);
      toast.success("Shipment registered successfully!");
    }

    setFName(""); setLName(""); setEmail(""); setPhone(""); setGender(""); setHobby([]); setAddress(""); setCity(""); setPostal("");
  };

  const inputClasses = "w-full border-b border-gray-200 p-2 text-sm focus:border-blue-500 outline-none transition-colors bg-transparent h-10";
  const bigSelectorClasses = "w-5 h-5 cursor-pointer accent-blue-600 transition-transform hover:scale-110";

  return (
    <div className="min-h-screen bg-white flex items-stretch">
      <div className="flex flex-col md:flex-row w-full shadow-none border-0">

        <div className="md:w-1/3 bg-gradient-to-br from-[#6366f1] via-[#3b82f6] to-[#06b6d4] p-8 md:p-12 text-white flex flex-col justify-between relative">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-3 h-3 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="font-black tracking-tighter text-xl">HORIZON <span className="font-light opacity-80 uppercase text-xs tracking-widest ml-1 text-nowrap">Logistics</span></span>
            </div>
            <p className="text-xs font-bold tracking-[0.2em] mb-4 opacity-70 uppercase">
                {editIndex !== null ? "Update Mode" : "Registration Portal"}
            </p>
            <h1 className="text-6xl font-extrabold leading-[1.1] mb-6">
                {editIndex !== null ? "Modify Record" : "Dispatch Smarter"}
            </h1>
            <p className="text-sm opacity-80 leading-relaxed max-w-sm">
              Register your workspace to our global shipping network. Simplified registration for professional logistics management.
            </p>
          </div>
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        {/* RIGHT PANEL - FORM */}
        <div className="md:w-2/3 bg-white p-6 md:p-10 lg:px-20 flex flex-col justify-center">
          <div className="max-w-2xl w-full mx-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-1 text-center uppercase tracking-wider">
              {editIndex !== null ? "Edit Shipment Record" : "Create Shipment Account"}
            </h2>
            <p className="text-center text-gray-400 text-[10px] mb-10 tracking-[0.2em] font-bold uppercase">Authorized Personnel Only</p>

            <form className="space-y-6" onSubmit={handleSubmit}>

              {/* Sender Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">First Name (Rep)</label>
                  <input type="text" placeholder="First Name" className={inputClasses} value={fName} onChange={(e) => setFName(e.target.value)} />
                  {error.fname && <span className="text-red-500 text-[10px]">{error.fname}</span>}
                </div>

                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">Last Name (Rep)</label>
                  <input type="text" placeholder="Last Name" className={inputClasses} value={lName} onChange={(e) => setLName(e.target.value)} />
                  {error.lname && <span className="text-red-500 text-[10px]">{error.lname}</span>}
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">Business Email</label>
                  <input type="email" placeholder="email@company.com" className={inputClasses} value={email} onChange={(e) => setEmail(e.target.value)} />
                  {error.email && <span className="text-red-500 text-[10px]">{error.email}</span>}
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">Phone Number</label>
                  <input type="number" placeholder="9999999999" className={inputClasses} value={phone} onChange={(e) => setPhone(e.target.value)} />
                  {error.phone && <span className="text-red-500 text-[10px]">{error.phone}</span>}
                </div>
              </div>

              {/* Gender & Services */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-6 border-y border-gray-50">
                <div>
                  <label className="block text-[10px] font-bold text-blue-500 mb-4 uppercase tracking-widest">Gender Representative</label>
                  <div className="flex gap-6 text-xs text-gray-600 font-medium">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="gender" value="Male" checked={gender === "Male"} onChange={(e) => setGender(e.target.value)} className={bigSelectorClasses} />
                      <span className="group-hover:text-blue-600">Male</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input type="radio" name="gender" value="Female" checked={gender === "Female"} onChange={(e) => setGender(e.target.value)} className={bigSelectorClasses} />
                      <span className="group-hover:text-blue-600">Female</span>
                    </label>
                  </div>
                  {error.gender && <span className="text-red-500 text-[10px]">{error.gender}</span>}
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-blue-500 mb-4 uppercase tracking-widest">Premium Services</label>
                  <div className="flex gap-x-6 gap-y-3 text-xs text-gray-600 font-medium flex-wrap">
                    {shippingServices.map((service) => (
                      <label key={service} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" value={service} checked={hobby.includes(service)} onChange={handleServiceChange} className={bigSelectorClasses} />
                        <span className="group-hover:text-blue-600">{service}</span>
                      </label>
                    ))}
                  </div>
                  {error.services && <span className="text-red-500 text-[10px]">{error.services}</span>}
                </div>
              </div>

              {/* Address Line */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">Origin Address</label>
                <textarea placeholder="Street, Suite, Floor" rows={1} className={`${inputClasses} resize-none overflow-hidden pt-2`} value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                {error.address && <span className="text-red-500 text-[10px]">{error.address}</span>}
              </div>

              {/* City and Postal */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">City</label>
                  <select className={`${inputClasses} appearance-none cursor-pointer bg-white`} value={city} onChange={(e) => setCity(e.target.value)}>
                    <option value="">--Select City--</option>
                    <option value="Surat">Surat</option>
                    <option value="Rajkot">Rajkot</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Nagpur">Nagpur</option>
                  </select>
                  {error.city && <span className="text-red-500 text-[10px]">{error.city}</span>}
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] font-bold text-gray-400 mb-1 uppercase tracking-tighter">Postal Code</label>
                  <input type="text" placeholder="Zip Code" className={inputClasses} value={postal} onChange={(e) => setPostal(e.target.value)} />
                  {error.postal && <span className="text-red-500 text-[10px]">{error.postal}</span>}
                </div>
              </div>

              {/* Submit Section */}
              <div className="pt-10 flex flex-col items-center">
                <button 
                  type="submit" 
                  className={`w-full md:w-80 bg-gradient-to-r ${editIndex !== null ? 'from-orange-600 to-amber-500' : 'from-blue-600 to-cyan-500'} text-white font-bold py-3 px-8 rounded shadow-lg transition-all uppercase tracking-widest text-[11px]`}
                >
                  {editIndex !== null ? "Update Shipment Registration" : "Confirm Shipment Registration"}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}