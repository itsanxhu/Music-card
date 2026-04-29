import { Ellipsis } from "lucide-react";
import { ArrowDownToLine } from "lucide-react";
import { useState } from "react";
import { BsFillPinAngleFill } from "react-icons/bs";

const Card = ({ songName, artist, img, type }) => {
  const [active, setactive] = useState(false);
  return (
    <div>
      <div
        onClick={() => setactive(!active)}
        className={`group   m-auto hover:-translate-y-1.5 transition duration-300 ease-in-out bg-white h-20 w-90 rounded-xl cursor-pointer`}
      >
        <div className="left flex justify-between items-center p-2">
          <div className="flex gap-4 items-center">
            <img className="w-16 rounded-xl" src={img} alt="img" />
            <div className="center flex flex-col justify-between gap-1.5">
              <h3
                className={`${active ? "text-[#6c39ef]" : ""}  group-hover:text-[#6c39ef] font-semibold text-sm tracking-tight `}
              >
                {songName}
              </h3>
              <p className="text-xs font-medium text-gray-600">{artist}</p>
            </div>
          </div>
          <div className="icon flex items-center gap-2 pr-2.5">
            {type === "pinned" ? (
              <div className="pr-2.5">
                <BsFillPinAngleFill
                  size={20}
                  className="hover:text-gray-600 text-[#6c39ef]"
                />
              </div>
            ) : (
              <>
                <ArrowDownToLine size={18} className="hover:text-[#6c39ef]" />
                <Ellipsis size={20} className="hover:text-[#6c39ef]" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
