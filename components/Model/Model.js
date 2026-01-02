import React,{useState,useEffect} from 'react'
import Image from "next/image";

import Style from "./Model.module.css";
import images from "./../../assets";
const Model = ({setOpenModel,connectWallet}) => {
  const walletMenu = ["MetaMask","Coinbase","wallet","walletConnect"];
  return (
    <div className={Style.Model}>
      <div className={Style.Model_box}>
      {/* Model heading */}
        <div className={Style.Model_box_heading}>
           <p>Connect a wallet</p>
          <div className={Style.Model_box_heading_img}>
          <Image src={images.close} alt="logo" width={50} height={50} 
          onClick={()=>setOpenModel(false)}
          />
          </div>
        </div>
       
       {/* wallet  */}
        <div className={Style.Model_box_wallet}>
          {walletMenu.map((item,i)=>(
            <p key={i} onClick={()=>connectWallet()}>
              {item}
            </p>
          ))}
        </div>
        {/* some text guidlines */}
        <p className={Style.Model_box_para}>
            By connecting a wallet, you agree to Uniswap Labs' <br/> Terms of service and
            consent to its Privacy Policy
        </p>
      </div>
    </div>
  )
}

export default Model