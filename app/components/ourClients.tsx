// import React from "react";
// import { clients } from "@/public/files/ourClients";
// import Image from "next/image";

// const OurClients = () => {
//   return (
//     <div className="bg-[#F4F4F4]">
//       <div>Our Clients</div>
//       <div className="flex overflow-hidden space-x-16 w-full group">
//         <div className="flex space-x-16 loop-scroll-animation group-hover:paused">
//           {/* Render the skills list twice for seamless scrolling */}
//           {clients.map((client, index) => (
//              <Image key={index} src={client.image} alt="client image" className="w-36 "/>
//           ))}
//         </div>
//         <div
//           className="flex space-x-16 loop-scroll-animation group-hover:paused"
//           aria-hidden="true"
//         >
//           {/* Render the clients list twice for seamless scrolling */}
//           {clients.map((client, index) => (
//             <Image key={index} src={client.image} alt="client image" className="w-36 "/>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default OurClients;

import React from "react";
import { clients } from "@/public/files/ourClients";
import Image from "next/image";

const OurClients = () => {
  return (
    <div className="bg-[#F4F4F4] py-3 overflow-hidden">
      <h2 className="text-center text-2xl font-semibold mb-4">Our Clients</h2>

      {/* Main scroll container */}
      <div className="relative w-full overflow-hidden group">
        {/* We render two identical tracks for a continuous effect */}
        <div className="flex items-center w-max animate-scroll space-x-12">
          {clients.map((client, index) => (
            <Image
              key={`client-1-${index}`}
              src={client.image}
              alt={`Client ${index}`}
              className={`w-36 object-fit ${
                client.name === "client1" && "h-16"
              }`}
            />
          ))}
          {clients.map((client, index) => (
            <Image
              key={`client-2-${index}`}
              src={client.image}
              alt={`Client ${index}`}
              className={`w-36 object-fit ${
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
