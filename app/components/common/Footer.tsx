import Image from "next/image";
// import logo from "@/public/images/FooterLogo.svg";
import logo from "@/public/images/final_logo_3_4x.webp";
import Link from "next/link";
import { Calendar } from "lucide-react";

export default function Footer() {
  return (
    <footer className="absolute  w-full bg-linear-to-t from-[#EAF3FA] to-white border-t border-gray-200 py-10 px-6 md:px-16 lg:px-24">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row md:justify-between md:items-start gap-10">
        {/* Center - Links */}
        <div className="flex sm:w-[60%]  gap-10 sm:text-center md:text-left mb-4">
          <div className="flex flex-col  items-start space-y-4">
            <Image
              src={logo}
              alt="Cupped Logo"
              width={80}
              height={80}
              priority
              className="w-32 sm:w-40"
            />
          </div>
          <div className="flex justify-between gap-6 sm:gap-10">
            <div className="text-start">
              <h4 className="font-semibold text-gray-900 mb-3 text-[10px] xs:text-xs sm:text-sm">Our Services</h4>
              <ul className="space-y-2 text-gray-700 text-[10px] xs:text-xs sm:text-sm">
                <li>
                  <Link href="#ourwork" className="hover:text-blue-600">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="#testimonial" className="hover:text-blue-600">
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="#faq" className="hover:text-blue-600">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="hover:text-blue-600">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div className="text-start ">
              <h4 className="font-semibold text-gray-900 mb-3 text-[10px] xs:text-xs sm:text-sm">Legal</h4>
              <ul className="space-y-2 text-gray-700 text-[10px] xs:text-xs sm:text-sm">
                <li>
                  <Link href="#" className="hover:text-blue-600">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-blue-600">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right - Newsletter */}
        <div className="w-full md:w-1/3 max-w-sm">
          <h4 className="font-semibold text-gray-900 mb-2">Newsletter</h4>
          <p className="text-sm text-gray-700 mb-4">
            Join our newsletter for product tips, tech insights, and exclusive
            perks, brewed by Cupped.
          </p>

          <form className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email address ..."
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="w-44">
              <div className="flex justify-center mt-10">
                {/* <ButtonCard content="Book a call" arrow={false} calendar={true} href="#" /> */}
                <Link
                  href={"https://cal.com/briceroman/welcome-cupped"}
                  target="_blank"
                  className={
                    "bg-[#09325E] text-white w-40 font-bold flex justify-center items-center gap-2 rounded-full px-4 py-2 transition-all duration-300 ease-in-out hover:bg-linear-to-b from-[#09325E] to-[#1268C4] text-center border-[3px] border-t-[6px] border-[#0095FF] cursor-pointer"
                  }
                >
                  <Calendar className="w-4 h-4" />
                  Let&apos;s Talk?
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>
      <p className="max-w-6xl mx-auto  text-gray-600 text-[10px] xs:text-xs sm:text-sm">
        © 2025 Cupped. All rights reserved.
      </p>
    </footer>
  );
}
