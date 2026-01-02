import React from 'react'
import Image from "next/image";

import Styles from "./Token.module.css";
import images from "../../assets";
import {Toggle} from "../index";
const Token = ({ setOpenSettings }) => {
  return (
    <div className={Styles.Token}>
      <div className={Styles.Token_box}>
        {/* Heading */}
        <div className={Styles.Token_box_heading}>
          <h4>Setting</h4>
          <Image src={images.close} alt="logo" height={50} width={50} onClick={()=>setOpenSettings(false)}/>
        </div>
        {/* input label with icon */}
         <p className={Styles.Token_box_para}>
          Slipage tolerance{""}
          <Image src={images.lock} alt={"logo"} width={20} height={20} />
         </p>
         {/* input for set tolerence */}
         <div className={Styles.Token_box_input}>
          <button>Auto</button>
          <input type={"text"} placeholder="0.10%" />
         </div>
  
        {/* input label with icon */}
        <p className={Styles.Token_box_para}>
          Deatline Time{""}
          <Image src={images.lock} alt={"logo"} width={20} height={20} />
        </p>
        {/* input for set tolerence */}
        <div className={Styles.Token_box_input}>
          <input type={"text"} placeholder="30" />
          <button>minutes</button>
        </div>
          <h3>Interface Setting</h3>

          <div className={Styles.Token_box_toggle}>
            <p>Transaction deadline</p>
            <Toggle label="No"/>
          </div>
      </div>
    </div>
  )
}

export default Token