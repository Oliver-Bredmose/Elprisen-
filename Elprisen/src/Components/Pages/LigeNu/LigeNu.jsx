import style from "./LigeNu.module.scss"
import { useElpriser } from "../../../Hooks/UseElprisen"
import { useNavigate } from "react-router-dom";


export function LigeNu({priser}) {
  const nu = new Date()
  const Hour = nu.getHours()
  const filtered = priser.filter((pris)=> {
  const date = new Date(pris.time_start)
  const prisHour = date.getHours()
  return prisHour === Hour
  })
  
const navigate = useNavigate();

  const goToSettings = () => {
    navigate("/Settings");
  };

  return (
    
    <div className={style.ligeNu}>
      <div className={style.topRow}>
              <button className={style.gearIcon} onClick={goToSettings}>
                <img src="./src/Components/images/Gear.png" alt="gear icon" />
              </button>
            </div>

            <div className={style.header}>
              <h1>Elprisen lige nu</h1>
            </div>
      
          <div className={style.cirkel3}>
      <div className={style.cirkel}>
        <div className={style.cirkel2}>
      <div>{<p>{filtered && filtered[0].DKK_per_kWh} KR. <br /> PR. KWH</p>}</div>  
            
        </div>

        </div>
      </div>
      <div className={style.clock}>{Hour}.00 - {Hour +1}.00</div>
    </div>
  )
}