import { useState } from "react";
import type { ChangeEvent } from "react";
import { FaUserCircle } from "react-icons/fa";

export default function ProfileBuilder() {
  const [name, setName] = useState("");
  const [bgColor, setBgColor] = useState("#E6E6E6");
  const [profilePic, setProfilePic] = useState<string | null>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfilePic(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <div className="min-h-screen flex-col flex items-center justify-center bg-indigo-100 p-4">
        <h1 className="text-4xl text-indigo-500 font-bold mb-3 text-col">
          Build Your Profile
        </h1>
        <div className="flex flex-col h-100 md:flex-row w-3xl gap-8 items-center border-3 border-indigo-400 rounded-2xl shadow-xl p-3 ">
          <div className="flex flex-col gap-4 w-1/2 p-4">
            <input
              id="userName"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="p-3 border-3 border-indigo-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <label className="flex flex-col items-center border-3 border-dashed border-indigo-400 rounded-lg p-4 cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition">
              {profilePic ? "Change Profile Picture" : "Upload Profile Picture"}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            <label className="flex items-center gap-2">
              Card Background:
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-10 h-10 p-0 border-0 cursor-pointer rounded"
              />
            </label>
          </div>

          {/* Live Preview */}
          <div
            className="w-1/2 h-full flex flex-col items-center justify-center p-6 rounded-full border-1 border-black-50"
            style={{ backgroundColor: bgColor }}
          >
            <div className="relative w-32 h-32 mb-4 transition-transform transform hover:scale-105">
              {profilePic ? (
                <img
                  src={profilePic}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full border-4 border-white shadow-md"
                />
              ) : (
                <FaUserCircle className="w-full h-full items-center" />
              )}
            </div>

            {name ? (
              <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
            ) : (
              <label htmlFor="userName" className="cursor-pointer">
                <h2 className="text-gray-400 italic">Your Name Here</h2>
              </label>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
