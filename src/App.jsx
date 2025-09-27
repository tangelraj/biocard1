import React from "react";
import BioCard from "./BioCard";   // ✅ now it will work

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-50">
      <BioCard 
        name="Angel Raj" 
        age={25} 
        bio="I am a passionate developer learning React and Django. I love building projects and solving real-world problems with code."
      />
    </div>
  );
}

export default App;
