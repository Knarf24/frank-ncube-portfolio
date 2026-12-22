// A loose double line around a box, or a wavy rule, like a pen sketch. The
// lines are drawn in percentages and stretched to fit, so they need no
// JavaScript and no measuring.
const shapes = {
  box: [
    "M-.6 .4Q50 -.5 100.5 .6M100.3 -.9Q100.7 50 100.1 100.8M100.9 100.2Q50 100.7 -.5 99.7M.3 100.9Q-.5 50 .4 -.7",
    "M.5 -.5Q50 .5 99.6 -.4M99.7 .8Q99.9 50 100.6 99.4M99.5 99.6Q50 99.4 .7 100.5M-.5 99.5Q.4 50 -.4 .6",
  ],
  button: [
    "M-1.4 3Q50 -3 101.2 4M100.4 -6Q101.3 50 99.7 105M101.6 98Q50 104 -.9 97M.6 106Q-1.2 50 .7 -5",
    "M.8 -3Q50 4 99.3 -2M99.4 5Q99.8 50 101 97M99.1 102Q50 96 1 103M-.9 96Q.8 50 -.8 4",
  ],
  line: [
    "M0 45Q8 20 16 48T34 52T50 44T67 55T84 46T100 50",
    "M0 60Q9 85 18 55T35 45T52 60T70 42T86 58T100 46",
    "M0 50Q6 62 15 40T33 60T51 50T69 58T85 40T100 55",
  ],
};

export function Sketch({ shape = "box" }: { shape?: keyof typeof shapes }) {
  return (
    <svg className="sketch" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
      {shapes[shape].map((d) => (
        <path key={d} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}

export function Rule() {
  return (
    <div className="night-rule" aria-hidden="true">
      <Sketch shape="line" />
    </div>
  );
}
