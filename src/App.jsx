import { Ellipsis } from "lucide-react";
import { ArrowDownToLine } from "lucide-react";

const App = () => {
  return (
    <div className="parent flex justify-center">
      <div className="card  h-[25em] w-[35em] m-36 flex justify-center">
        <div className="card-child hover:-translate-y-1.5 transition duration-300 ease-in-out bg-white h-20 w-85 rounded-xl">
          <div className="left flex justify-between items-center p-2">
            <div className="flex gap-4 items-center">
              <img
                className="w-16 rounded-xl"
                src="https://i.pinimg.com/1200x/3c/ea/a3/3ceaa35c63293fce47260564aff02f79.jpg"
                alt=""
              />

              <div className="center flex flex-col justify-between gap-1.5">
                <h3 className="font-semibold text-sm">Calm Down</h3>
                <p className="text-xs font-medium text-gray-500">
                  Rema Ft.Selena Gomez
                </p>
              </div>
            </div>

            <div className="icon flex items-center gap-1.5 pr-2.5">
              <div className=" rounded-full p-1.5">
                <ArrowDownToLine size={18} />
              </div>

              <Ellipsis size={20} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
