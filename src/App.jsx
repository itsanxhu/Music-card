import Card from "./Components/Card";
import Water from "./Components/Water";

const App = () => {
  const musicCard = [
    {
      id: 1,
      className: "scale-200",
      songName: "Calm Down",
      artist: "Rema Ft.Selena Gomez",
      img: "https://i.pinimg.com/1200x/3c/ea/a3/3ceaa35c63293fce47260564aff02f79.jpg",
      type: "pinned",
    },
    {
      id: 2,
      songName: "Greedy",
      artist: "Tate McRae",
      img: "https://i.pinimg.com/1200x/64/72/0e/64720e786845dc6f9235da17dded99f1.jpg",
      type: "normal",
    },
    {
      id: 3,
      songName: "Drivers license",
      artist: "Olivia Rodrigo",
      img: "https://i.pinimg.com/736x/cc/ca/5c/ccca5c1d778a1ab6a8b848b190160b26.jpg",
      type: "normal",
    },
  ];
  return (
    <div className="h-screen flex justify-center relative">
      <div className="card  h-[25em] w-[35em] m-36 flex flex-col gap-3 ">
        {musicCard.map((music) => (
          <Card
            key={music.id}
            songName={music.songName}
            artist={music.artist}
            img={music.img}
            type={music.type}
          />
        ))}
      </div>
      <div className="absolute bottom-0 w-full">
        <Water />
      </div>
    </div>
  );
};

export default App;