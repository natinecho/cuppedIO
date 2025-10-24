import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
const ButtonCard = ({ content, arrow, calendar,href  }: { content: string, arrow: boolean, calendar: boolean,href:string }) => {
  return (
    <>
      <Link
        href={href}
        className={"bg-[#09325E] text-white font-bold  flex  items-center gap-2  rounded-full px-6 py-3 transition-all duration-300 ease-in-out hover:bg-linear-to-b to-[#09325E] from-[#1268C4] border-4 border-t-8 border-[#0095FF] cursor-pointer "}
      >
        {calendar && <Calendar size={16} />} 
        {content}
        {/* move the arrow a bit right while hovering  */}
        {/* {arrow && <span className="ml-2 transition-transform duration-300 ease-in-out group-hover:translate-x-1"><ArrowRight size={16} /></span>} */}

        {arrow && <ArrowRight size={16} className="hover:translate-x-1"/>} 
      </Link>
    </>
  );
};

export default ButtonCard;