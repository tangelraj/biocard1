import React from "react";

function BioCard({ name, age, bio }) {
  return (
    <div className="max-w-sm mx-auto bg-white border border-gray-300 rounded-2xl shadow-lg p-6 text-center">
      <h2 className="text-2xl font-bold text-indigo-700 mb-2">{name}</h2>
      <p className="text-lg text-gray-600 mb-3">Age: {age}</p>
      <p className="text-base text-gray-500">{bio}</p>
    </div>
  );
}

export default BioCard;
