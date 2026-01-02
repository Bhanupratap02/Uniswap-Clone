import React ,{useState,useEffect} from 'react'
import Image from "next/image"

import images from "../../assets"
import Style from "./PoolAdd.module.css"
import {Token,SearchToken} from "../../components/index"
const PoolAdd = () => {
  const [openModal, setOpenModal] = useState(false);
  const [openTokenModal, setOpenTokenModal] = useState(false);
  const [active, setActive] = useState(1)
  const [openFee, setOpenFee] = useState(false);
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(0)
  const feePairs = [
    {
      fee:"0.05%",
      info:"Best for stable pair",
      number:"0% Select"
    },
    {
      fee: "0.3%",
      info: "Best for stable pair",
      number: "0% Select"
    }, {
      fee: "0.1%",
      info: "Best for stable pair",
      number: "0% Select"
    },
  ];
  const minPriceRange = (text) =>{
    if(text == "+"){
      setMinPrice(minPrice + 1);
    } else if( text == "-" && minPrice != 0){
      setMinPrice(minPrice - 1);
    }
  }
  const maxPriceRange = (text) => {
    if (text === "+") {
      setMaxPrice(maxPrice + 1);
    } else if (text === "-" && maxPrice != 0) {
      setMaxPrice(maxPrice - 1);
    }
  }
  return (
    <div className={Style.PoolAdd}>
      <div className={Style.PoolAdd_box}>
     {/* header section */}
        <div className={Style.PoolAdd_box_header}>
        {/* left header */}
          <div className={Style.PoolAdd_box_header_left}>
            <Image src={images.arrowLeft} alt="images" width={30} height={30}/>
          </div>
          {/* middle header */}
          <div className={Style.PoolAdd_box_header_middle}>
           <p>Add Liquidity</p>
          </div>
          {/* Right header */}
          <div className={Style.PoolAdd_box_header_Right}>
            <p>Clear All</p>
            <Image src={images.close} width={50} height={50} onClick={()=> setOpenModal(true)} />
          </div>
        </div>
         {/* Section for select Price Range:left section and right section */}
         <div className={Style.PoolAdd_box_price}>
          {/* left side start  below*/}
          <div className={Style.PoolAdd_box_price_left}>
            <h4>Select Pair</h4>
            {/* token section */}
            <div className={Style.Pool_Add_price_left_token}>
                  {/* token one info */}
              <div onClick={() => setOpenTokenModal(true)} className={Style.Pool_Add_price_left_token_info}>
              <p><Image src={images.etherlogo} alt="image" height={20} weight={20}/></p>
              <p>UNI</p>
              <p>icon</p>
              </div>
                {/* token two info */}
              <div className={Style.Pool_Add_price_left_token_info} 
              onClick={()=>setOpenTokenModal(true)}>
                   <p>
                    <Image src={images.etherlogo} alt="image" height={20} width={20}/>
                   </p>
                   <p>WETH</p>
                   <p>icon</p>
              </div>
            </div>
             
             {/*  fee section */}
            <div className={Style.Pool_Add_price_left_fee}>
              <div>
               <h4>Fee teir</h4>
               <p>The % you will earn in fees</p>
              </div>
               {openFee ? (
                <button onClick={()=>setOpenFee(false)}>Hide</button>
               ):(
                  <button onClick={() => setOpenFee(true)}>Show</button>
               )}
             </div>

              {/* FEE List */}
              {openFee && (
              <div className={Style.Pool_Add_price_left_list}>
              {/* mapping list item */}
                {feePairs.map((item,i)=>(
                  <div className={Style.Pool_Add_price_left_list_item}
                  key={i} onClick={() =>setActive(i+1)}
                  >
                    <div className={Style.Pool_Add_price_left_list_item_info}>
                      <p>{item.fee}</p>
                      <p>
                      {active == i +1 ? (<Image src={images.tick} alt="image" width={20} height={20} />):("")}
                      </p>
                    </div>
                    <small>{item.info}</small>
                    <p className={Style.PoolAdd_box_price_left_list_item_para}>
                      {item.number}
                    </p>
                  </div>
              ))}

              </div>
              )}
              {/* Deposit amount section start */}
              <div className={Style.PoolAdd_box_deposit}>
                   <h4>Deposit Amount</h4>
                {/* deposit box for token 1 */}
              <div className={Style.PoolAdd_box_deposit_box}>
                <input type={"text"} placeholder="0"/>
                <div className={Style.PoolAdd_box_deposit_box_input}>
                  <p>
                    <small>UNI</small> Uniswap
                  </p>
                  <p className={Style.PoolAdd_box_deposit_box_input_balance}>
                   Balance:0.00
                  </p>
                </div>
              </div>
              {/* deposit box for token 2 */}
              <div className={Style.PoolAdd_box_deposit_box}>
                <input type={"text"} placeholder="0" />
                <div className={Style.PoolAdd_box_deposit_box_input}>
                  <p>
                    <small>ETH</small> Ether
                  </p>
                  <p className={Style.PoolAdd_box_deposit_box_input_balance}>
                    Balance:0.00
                  </p>
                </div>
              </div>
            
              </div>
            {/* Deposit section end above */} 
          </div>
          {/* left side start above */}

          {/* Right side start below */}
          <div className={Style.PoolAdd_box_price_right}>
             <h4>Set Price Range</h4>
            <div className={Style.PoolAdd_box_price_right_box}>
              <p className={Style.PoolAdd_box_price_right_box_para}>
                Current Price:41.1494 Testv4 per WETH
              </p>
              <Image src={images.wallet} alt={"imags"} height={80} weight={80}/>
              <h3>Your position will appear here</h3>
            </div>
            {/* price range */}
            <div className={Style.PoolAdd_box_price_right_range}>
              {/* Min price */}
              <div className={Style.PoolAdd_box_price_right_range_box}>
                <p>Min Price</p>
                <p className={Style.PoolAdd_box_price_right_range_box_para}
                 onClick={(e)=>minPriceRange(e.target.innerText)}
                >
                  <small>-</small>{minPrice}<small>+</small>
                </p>
                <p>Testv4 per WETH</p>
              </div>
              {/* Max Price */}
              <div className={Style.PoolAdd_box_price_right_range_box}>
                <p>Max Price</p>
                <p className={Style.PoolAdd_box_price_right_range_box_para}
                  onClick={(e) => maxPriceRange(e.target.innerText)}
                >
                  <small>-</small>{maxPrice}<small>+</small>
                </p>
                <p>Testv4 per WETH</p>
              </div>
         
            </div>
               {/* Button */}
            <div className={Style.PoolAdd_box_price_right_button}>
               <button>Full Range</button>
            </div>
            <div className={Style.PoolAdd_box_price_right_amount}>
               <button>Enter a amount</button>
            </div>

          </div>
          {/* Right side end above */}
         </div>
         {/*  price section end above */}
      </div>
      {/* pool box container section end above */}
       {openModal && (
          <div className={Style.token}>
         <Token setOpenSettings={setOpenModal}/>
        </div>)}
          {openTokenModal && (
            <div className={Style.token}>
              <SearchToken tokenData="hey" openToken={setOpenTokenModal}/>
            </div>
          )}
    </div>
  )
}

export default PoolAdd