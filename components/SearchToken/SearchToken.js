import React,{useState} from 'react';
import Image from "next/image";

import Styles from "./SearchToken.module.css";
import images from "../../assets";

const SearchToken = ({openToken,tokens,tokenData}) => {
   const [active, setActive] = useState(1);

   const coin = [
    {
      img:images.ether,
      name:"ETH"
    },
     {
       img: images.ether,
       name: "DAI"
     },
     {
       img: images.ether,
       name: "DOG"
     },
     {
       img: images.ether,
       name: "FUN"
     },
     {
       img: images.ether,
       name: "WETH"
     },
     {
       img: images.ether,
       name: "UNI"
     },
     {
       img: images.ether,
       name: "TIME"
     },
     {
       img: images.ether,
       name: "LOO"
     },
     {
       img: images.ether,
       name: "OOO"
     },

   ];
  const tokenClickHandler = (item,i) =>{
    setActive(i+1)
    tokens({
      name:item.name,
      img:item.img,
      symbol:item.symbol,
      tokenBalance: item.tokenBalance,
      tokenAddress: item
    })
  }
  return (
    <div className={Styles.SearchToken}>
      <div className={Styles.SearchToken_box}>
       {/* heading */}
           <div className={Styles.SearchToken_box_heading}>
            <h4>Select a token</h4>
            <Image src={images.close} alt="logo" width={50} height={50} onClick={()=>openToken(false)}/>
           </div>
           {/* search  */}
           <div className={Styles.SearchToken_box_search}>
            <Image src={images.search} alt="logo" width={20} height={20}/>
            <input type={"text"} placeholder="Search name and paste the address"/>
           </div>
           {/* tokens for select */}
           <div className={Styles.SearchToken_box_token}>
            {tokenData.map((item,i)=>(
              <span key={i}
              className={active === i +1 ? `${Styles.active}`:""} onClick={()=>tokenClickHandler(item,i)}>
                <Image src={item.img || images.ether} alt="image" width={30} height={30} />
                {item.symbol}
              </span>
            ))}
           </div>
             

      </div>
    </div>
  )
}

export default SearchToken