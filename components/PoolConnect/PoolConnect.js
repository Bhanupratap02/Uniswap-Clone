import React from 'react'
import Image from "next/image"

import Style from "./PoolConnect.module.css"
import images from "../../assets";
const PoolConnect = () => {
  return (
    <div className={Style.PoolConnect}>
      <div className={Style.PoolConnect_box}>
     
      {/* header section */}
      <div className={Style.PoolConnect_box_header}>
        <h2>Pool</h2>
        <p>+ New Position</p>
      </div>
   {/* Middle section */}
   <div className={Style.PoolConnect_box_middle}>
     <Image src={images.wallet} alt="wallet" height={80} weight={80}/>
     <p>Your active V3 liquidity positions will appear here</p>
     <button>Connect Wallet</button>
   </div>

   {/* last section:info */}
   <div className={Style.PoolConnect_box_info}>
          <div className={Style.PoolConnect_box_info_left}>
            <h5>Learn about providing liquidity</h5>
            <p>Check our v3 LP walkthrough and migrate guide</p>
          </div>
          <div className={Style.PoolConnect_box_info_right}>
            <h5>Top Pools</h5>
            <p>Explore Uniswap Analytics</p>
          </div>
   </div>


      </div>
    </div>
  )
}

export default PoolConnect