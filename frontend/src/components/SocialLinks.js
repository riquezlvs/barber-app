import Link from "next/link";
import { RiInstagramFill } from "react-icons/ri";
import { AiFillTikTok } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";

const SocialLinks = ({ className = "" }) => (
  <div className={`flex flex-row gap-5 ${className}`}>
    <Link href="/" aria-label="TikTok">
      <AiFillTikTok className="size-7 text-[#D2A537] hover:text-white transition-colors duration-300" />
    </Link>
    <Link href="/" aria-label="Facebook">
      <FaFacebookSquare className="size-7 text-[#D2A537] hover:text-white transition-colors duration-300" />
    </Link>
    <Link href="/" aria-label="Instagram">
      <RiInstagramFill className="size-7 text-[#D2A537] hover:text-white transition-colors duration-300" />
    </Link>
  </div>
);

export default SocialLinks;