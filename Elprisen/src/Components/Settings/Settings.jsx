import { useState } from "react";
import style from "./Settings.module.scss";

function Toggle() {
  const [toggled, setToggled] = useState(false);
  return (
    <button
      className={`${style.toggleBtn} ${toggled ? style.toggled : ""}`}
      onClick={() => setToggled(!toggled)}
    >
      <div className={style.thumb}></div>
    </button>
  );
}

export function Settings() {
  return (
    <div className="columnCenter">

      <h1>Indstillinger</h1>

      <div className={style.Center}><p>Priser ink. moms</p> <Toggle /></div>
      <div className={style.Center}><p>Laveste pris alarm</p> <Toggle /></div>

      <div className={style.dropdown}>
        <p>Vælge region</p>
        <div className={style.dropdownwrapper}>
          <button className={style.dropbtn}>Vælg ▾</button>
          <div className={style.dropdowncontent}>
            <a href="#">Region Øst</a>
            <a href="#">Region Vest</a>
          </div>
        </div>
      </div>

    </div>
  );
}