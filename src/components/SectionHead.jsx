import Pill from "./Pill.jsx";
export default function SectionHead({ pill, title, aside }) {
  return (
    <div className="shead">
      <div><Pill>{pill}</Pill><h2>{title}</h2></div>
      {aside && <p className="aside">{aside}</p>}
    </div>
  );
}
