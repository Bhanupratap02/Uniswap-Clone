import React  from 'react'
import Image from 'next/image';

import Style from "./TokenList.module.css"
import images from "../../assets";

const TokenList = ({ tokenData, setOpenTokenBox }) => {
  const data = [1,2,3,4,5,6,7]
  
  return (
    <div className={Style.TokenList}>
      <p className={Style.TokenList_close}
      onClick={()=>setOpenTokenBox(false)}
      >
        <Image src={images.close} alt="close" width={50} height={50}/>
      </p>
      <div className={Style.TokenList_title}>
        <h3>Your Token List</h3>
      </div>
      {tokenData.map((item,i)=>(<div key={i} className={Style.TokenList_box}>
        <div className={Style.TokenList_box_info}> 
          <p className={Style.TokenList_box_info_symbol}>{item.symbol}</p>
          <p>
           <span>{item.tokenBalance}</span> {item.name}
          </p>
        </div>
      </div>))}
    </div>
  )
}

export default TokenList;