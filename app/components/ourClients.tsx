import React from "react";
import { clients } from "@/public/files/ourClients";
import Image from "next/image";

const OurClients = () => {
  return (
    <div className="w-full bg-radial from-[#f0eded42] to-[#F4F4F4] py-3 overflow-hidden"
    style={{
          background:
            "radial-gradient(ellipse at top,rgba(255, 255, 255, 0.4) 0%,   #F4F4F4 100%, transparent 70%)",
        }}
        >
      <h2 className="text-center text-[22px] md:text-2xl font-semibold mb-4">Our Clients</h2>

      {/* Main scroll container */}
      <div className="relative w-full overflow-hidden group">
        {/* We render two identical tracks for a continuous effect */}
        <div className="flex items-center w-max animate-scroll space-x-4 sm:space-x-8 md:space-x-12">
          {clients.map((client, index) => (
            <Image
              key={`client-1-${index}`}
              src={client.image}
              alt={`Client ${index}`}
              className={`w-16 sm:w-28 md:w-36 object-fit ${
                client.name === "client1" && "h-12 sm:h-16"
              }`}
            />
          ))}
          {clients.map((client, index) => (
            <Image
              key={`client-2-${index}`}
              src={client.image}
              alt={`Client ${index}`}
              className={`w-16 sm:w-28 md:w-36 object-fit ${
                client.name === "client1" && "h-16"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurClients;
