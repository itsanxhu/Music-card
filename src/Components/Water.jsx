import Wave from "react-wavify";

const Water = () => (
  <Wave
    fill="url(#gradient)"
    style={{ display: "block", height: "300px" }}
    options={{
      height: 100,          // wave base height
      amplitude: 30,        // wave size (bigger = taller waves 🌊)
      speed: 0.2,
      points: 3,
    }}
  >
    <defs>
      <linearGradient id="gradient" gradientTransform="rotate(90)">
        <stop offset="0%" stopColor="#a68cee" />
        <stop offset="50%" stopColor="#8569e4" />
        <stop offset="100%" stopColor="#6b39bc" />
      </linearGradient>
    </defs>
  </Wave>
);

export default Water;
