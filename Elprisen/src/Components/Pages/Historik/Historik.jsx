import { useState } from "react"
import { useElpriser } from "../../../Hooks/UseElprisen"
import style from "./Historik.module.scss"
import { useNavigate } from "react-router-dom";


export function Historik() {
  const [valgtDato, setValgtDato] = useState(new Date().toISOString().split("T")[0])
  const { priser } = useElpriser(valgtDato)

  const navigate = useNavigate();

  const goToSettings = () => {
    navigate("/Settings");
  };

  return (
  <div>
     <div className={style.topRow}>
             <button className={style.gearIcon} onClick={goToSettings}>
               <img src="./src/Components/images/Gear.png" alt="gear icon" />
             </button>
           </div>
      <div className={style.header}>
              <h1>Historik</h1>
            </div>
      <div className={style.input}>
      <input 
        type="date" 
        value={valgtDato} 
        onChange={(e) => setValgtDato(e.target.value)} 
        />
      </div>
    <br />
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
