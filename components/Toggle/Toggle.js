import React from 'react'

import Styles from "./Toggle.module.css";

const Toggle = ({label}) => {
  return (
    <div className={Styles.Toggle}>
      <div className={Styles.Toggle_switch_box}>
        <input  type={"checkbox"} className={Styles.Toggle_checkbox} name={label} id={label}/>
        <label className={Styles.Toggle_label} htmlFor={label}>
         <span className={Styles.Toggle_inner}/>
         <span className={Styles.Toggle_switch}/>
        </label>
      </div>
    </div>
  )
}

export default Toggle