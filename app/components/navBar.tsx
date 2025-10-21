// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import LogoHeader from "@/public/images/LogoHeader.svg";
// import ButtonCard from "./Button";
// import { FaWhatsapp } from "react-icons/fa";
// const NavBar = () => {
//   const [isactive, setIsActive] = useState("Home");

//   return (
//     <>
//       <div className="w-full flex items-center justify-center fixed sm:top-8 left-0 z-40">
//         <div className="w-[88%] bg-[#0000000e] backdrop-blur-xl text-black  justify-between items-center px-6 py-1 rounded-full hidden md:flex ">
//           <Link href={"/"}>
//             <Image src={LogoHeader} alt="cupped.io" className="h-16" />
//           </Link>
//           <div className="flex items-center gap-1 text-[#09325E] text-lg font-semibold font-sans">
//             <Link
//               href={"#Home"}
//               className={`px-5 py-2 ${isactive === "Home" && "active_btn  "} `}
//               onClick={() => setIsActive("Home")}
//             >
//               Our Work
//             </Link>
//             <Link
//               href={"#Experiance"}
//               className={`px-5 py-2 ${
//                 isactive === "Experiance" && "active_btn "
//               }`}
//               onClick={() => setIsActive("Experiance")}
//             >
//               Our Solutions
//             </Link>
//             <Link
//               href={"#Skill"}
//               className={`px-5 py-2 ${isactive === "Skill" && "active_btn "}`}
//               onClick={() => setIsActive("Skill")}
//             >
//               Case Studies
//             </Link>
//             <Link
//               href={"#Projects"}
//               className={`px-5 py-2 ${
//                 isactive === "Projects" && "active_btn "
//               }`}
//               onClick={() => setIsActive("Projects")}
//             >
//               About Us
//             </Link>
//             <Link
//               href={"#Contact"}
//               className={`px-5 py-2 ${isactive === "Contact" && "active_btn "}`}
//               onClick={() => setIsActive("Contact")}
//             >
//               Blog
//             </Link>
//             <Link
//               href={"#Contact"}
//               className={`px-5 py-2 ${isactive === "Contact" && "active_btn "}`}
//               onClick={() => setIsActive("Contact")}
//             >
//               FAQ
//             </Link>
//           </div>
//           <div className="flex justify-between items-center gap-4">
//             <ButtonCard content="Contact Us" arrow={true} calendar={true} />

//             <div className="relative flex items-center justify-center w-14 h-14">
//               {/* Ripple layers */}
//               <span className="absolute inline-flex h-[130%] w-[130%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0s]" />
//               <span className="absolute inline-flex h-[110%] w-[110%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0.8s]" />
//               <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:1.6s]" />

//               {/* Button */}
//               <button
//                 className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#0DA724] text-white hover:text-[#0DA724] hover:bg-white shadow-lg z-10"
//                 aria-label="Chat on WhatsApp"
//               >
//                 <FaWhatsapp className="text-4xl" />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default NavBar;

"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { Menu, X } from "lucide-react";
import LogoHeader from "@/public/images/LogoHeader.svg";
import ButtonCard from "./Button";

const NavBar = () => {
  const [isactive, setIsActive] = useState("Home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Our Work", href: "#Home" },
    { name: "Our Solutions", href: "#Experiance" },
    { name: "Case Studies", href: "#Skill" },
    { name: "About Us", href: "#Projects" },
    { name: "Blog", href: "#Contact" },
    { name: "FAQ", href: "#Contact" },
  ];

  return (
    <>
      <div className="w-full flex items-center justify-center fixed top-8 left-0 z-40">
        {/* =========================================================================
           DESKTOP NAVBAR 
           ========================================================================= */}
        <div className="w-[88%] bg-[#0000000e] backdrop-blur-xl text-black justify-between items-center px-6 py-1 rounded-full hidden md:flex ">
          <Link href={"/"}>
            <Image src={LogoHeader} alt="cupped.io" className="h-16" />
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className="flex items-center gap-1 text-[#09325E] text-lg font-semibold font-sans">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-5 py-2 ${isactive === link.name.split(" ")[0] && "active_btn"} `}
                onClick={() => setIsActive(link.name.split(" ")[0])}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex justify-between items-center gap-4">
            <ButtonCard content="Contact Us" arrow={true} calendar={true} />

            <div className="relative flex items-center justify-center w-14 h-14">
              {/* Ripple layers (Desktop) */}
              <span className="absolute inline-flex h-[130%] w-[130%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0s]" />
              <span className="absolute inline-flex h-[110%] w-[110%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0.8s]" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:1.6s]" />

              {/* Button */}
              <button
                className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#0DA724] text-white hover:text-[#0DA724] hover:bg-white shadow-lg z-10"
                aria-label="Chat on WhatsApp"
              >
                <FaWhatsapp className="text-4xl" />
              </button>
            </div>
          </div>
        </div>

        {/* =========================================================================
           MOBILE NAVBAR (Menu Header)
           ========================================================================= */}
        <div className="w-[90%] flex md:hidden bg-[#0000000e] shadow-md backdrop-blur-xl text-black justify-between items-center px-6 py-1 rounded-full" >
          
          {/* Logo and Text */}
          <Link href={"/"} className="flex items-center gap-2" onClick={() => setIsMenuOpen(false)}>
            <Image src={LogoHeader} alt="cupped.io" className="h-12" />
          </Link>

          {/* WhatsApp Button and Menu Icon */}
          <div className="flex items-center gap-2">
            
            {/* WhatsApp Button with Ripple Effect */}
            <div className="relative flex items-center justify-center w-12 h-12">
              {/* Ripple layers (Mobile - scaled down) */}
              <span className="absolute inline-flex h-[130%] w-[130%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0s]" />
              <span className="absolute inline-flex h-[110%] w-[110%] rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:0.8s]" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ripple [animation-delay:1.6s]" />
              
              {/* WhatsApp Icon */}
        
            <button
                className="relative flex items-center justify-center h-12 w-12 rounded-full bg-[#0DA724] text-white hover:text-[#0DA724] hover:bg-white shadow-lg z-10"
                aria-label="Chat on WhatsApp"
              >
                <FaWhatsapp className="text-3xl" /> 
              </button>

            </div>
            
            {/* Hamburger/Close Menu Button */}
            <button 
                aria-label="Toggle Menu" 
                className="p-2 text-[#09325E]" 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>
      </div>

      {/* =========================================================================
         MOBILE MENU LINKS DROPDOWN (New)
         ========================================================================= */}
      <div 
        className={`fixed top-0 left-0 w-[98%] py-3 rounded-b-2xl bg-white shadow-lg transition-transform duration-300 ease-in-out z-30 md:hidden pt-24 ${
          isMenuOpen ? "translate-y-8" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col items-start px-6 gap-1 text-[#09325E] text-xl font-semibold">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`w-full py-3 border-b border-gray-100 transition-colors duration-200 ${
                isactive === link.name.split(" ")[0] ? "text-[#1268C4] font-bold" : "hover:text-[#1268C4]"
              }`}
              onClick={() => {
                setIsActive(link.name.split(" ")[0]);
                setIsMenuOpen(false);
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
        
        <div className="px-6 mt-8">
            <ButtonCard content="Schedule Your Call" arrow={true} calendar={true} />
        </div>
      </div>
    </>
  );
};

export default NavBar;