import React from "react";

const Loader = () => {
  return (
     <div className="p-6 space-y-10 animate-pulse">
      
      {[1,2,3,4].map((section) => (
        <div key={section}>
                    <div className="h-6 w-40 bg-gray-300 rounded mb-4" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4].map((i) => (
              <div
                key={i}
                className="h-48 bg-gray-300 rounded-xl"
              />
            ))}
          </div>

        </div>
      ))}

    </div>
  );
};

export default Loader;
