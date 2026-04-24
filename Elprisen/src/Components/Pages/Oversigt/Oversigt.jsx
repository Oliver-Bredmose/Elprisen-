import style from "./Oversigt.module.scss"
import { useElpriser } from "../../../Hooks/UseElprisen"
import { Settings } from "../../Settings/Settings";
import { useNavigate } from "react-router-dom";

export function Oversigt({priser}) {
  const navigate = useNavigate();

  const goToSettings = () => {
    navigate("/Settings");
  };

  const filtered = priser && priser.filter((pris) => {
  const hour = new Date(pris.time_start).getHours();
  const currentHour = new Date().getHours();
  return hour >= currentHour && hour < currentHour + 8;
});

const lavest = filtered && Math.min(...filtered.map(p => p.DKK_per_kWh));
const højest = filtered && Math.max(...filtered.map(p => p.DKK_per_kWh));
const currentPath = window.location.pathname;
    const settingsPath = "/settings";

  return (
    
    <div className={style.Oversigt}>
      <div className={style.topRow}>
        <button className={style.gearIcon} onClick={goToSettings}>
          <img src="./src/Components/images/Gear.png" alt="gear icon" />
          
        </button>
      </div>
      <div className={style.header}>
        <h1>Oversigt</h1>
      </div>
      <div className={style.circles}>
  <div className={style.circle}>
    <span>{lavest?.toFixed(4)} kr</span>
    <span>pr. kWh</span>
    <p>LAVESTE PRIS</p>
  </div>
  <div className={style.circle}>
    <span>{højest?.toFixed(4)} kr</span>
    <span>pr. kWh</span>
    <p>HØJESTE PRIS</p>
  </div>
</div>
      <div className={style.priser}>
        {priser && priser.map((pris) => {
          const hour = new Date(pris.time_start).getHours();
          const price = pris.DKK_per_kWh.toFixed(3);

          return (
            <div key={pris.time_start} className={style.row}>
              <span>kl. {hour}.00</span>
              <span className={style.price}>{price} kr</span>
            </div>
          );
        })}
      </div>
      <br />
    </div>
  )
}