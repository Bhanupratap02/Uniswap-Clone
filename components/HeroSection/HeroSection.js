import React, { useState, useContext } from 'react';
import Image from "next/image";
import Styles from "./HeroSection.module.css";
import images from "../../assets";
import { Token, SearchToken } from "../index";
import { SwapTokenContext } from "../../context/SwapContext"
const HeroSection = () => {

  const { singleSwapToken, connectWallet, account, weth9, dai, ether, tokenData, getPrice,
    SwapUpdatePrice } = useContext(SwapTokenContext)
  // states for open and close functionality
  const [openSettings, setOpenSettings] = useState(false);
  const [openToken, setOpenToken] = useState(false);
  const [openTokenTwo, setOpenTokenTwo] = useState(false);

  const [tokenSwapOutPut, setTokenSwapOutPut] = useState(0);
  const [poolMessage, setPoolMessage] = useState("");
  const [search, setSearch] = useState(false);
   const [swapAmount, setSwapAmount] = useState(0);
  // Token 1
  const [tokenOne, setTokenOne] = useState({
    name: "",
    img: "",
    symbol:"",
    tokenBalance:"",
    tokenAddress:""
  });
  // Token 2
  const [tokenTwo, setTokenTwo] = useState({
    name: "",
    img: "",
    symbol: "",
    tokenBalance: "",
    tokenAddress: ""
  });
const callOutPut = async (value) =>{
  const yourAccount = "0x97f991971a37D4Ca58064e6a98FC563F03A71E5c";
  const deadline = 10;
  const slippageAmount = 25;
  const data = await SwapUpdatePrice(
    value,
    slippageAmount,
    deadline,
    yourAccount
  );
 console.log(data);
 setTokenSwapOutPut(data[1]);
 setSearch(false);

  const poolAddress = "0xc2e9f25be6257c210d7adf0d4cd6e3e881ba25f8";
  const poolData = await getPrice(value,poolAddress);
  const message  = `${value} ${poolData[2]} = ${poolData[0]} ${poolData[1]}`;
  setPoolMessage(message);
}


  return (
    <div className={Styles.HeroSection}>
      <div className={Styles.HeroSection_box}>

        {/* HeroSection Heading */}
        <div className={Styles.HeroSection_box_heading}>
          <p>Swap</p>
          <Image src={images.close} alt="image" width={50} height={50} onClick={() => setOpenSettings(true)} />
        </div>
        {/* Hero section input and button for token 1 */}
        <div className={Styles.Herosection_box_input}>
          <input type="number" placeholder='0' onClick={(e) => (callOutPut(e.target.value),setSwapAmount(e.target.value),setSearch(true))} />
          <button onClick={() => setOpenToken(true)}>
            <Image src={tokenOne.img || images.etherlogo} alt="logo" width={20} height={20}
            />
            {tokenOne.symbol || "ETH"}
            <small>{tokenOne.tokenBalance.slice(0,7)}</small>
          </button>
        </div>

        {/* Hero section input and button for token 2 */}
        <div className={Styles.Herosection_box_input}>
          {/* <input type="text" placeholder='0' /> */}
          <p>
            {search?(
              <Image src={images.loading} width={100} height={40}
                alt="loading"
              />
            ):(
              tokenSwapOutPut
            )}
          </p>
          <button onClick={() => setOpenTokenTwo(true)}>
            <Image src={tokenTwo.img || images.etherlogo} alt="logo" width={20} height={20}
            />
            {tokenTwo.symbol || "ETH"}
            <small>{tokenTwo.tokenBalance.slice(0,7)}</small>
          </button>
        </div>
        {search ? (
          <Image src={images.loading} width={100} height={40}
            alt="loading"
          />
        ) : ( poolMessage )}
        {account ? (
          <button className={Styles.HeroSection_box_btn} onClick={() => singleSwapToken({
            token1:tokenOne,
            token2:tokenTwo,
            swapAmount
          })}>Swap</button>

        ) : (
          <button onClick={() => connectWallet()} className={Styles.HeroSection_box_btn}>ConnectWallet</button>
        )}
      </div>
      {openSettings && <Token setOpenSettings={setOpenSettings} />}
      {openToken && (
        <SearchToken
          openToken={setOpenToken}
          tokens={setTokenOne}
          tokenData={tokenData}
        />
      )}
      {openTokenTwo && (
        <SearchToken
          openToken={setOpenTokenTwo}
          tokens={setTokenTwo}
          tokenData={tokenData}
        />
      )}
    </div>
  )
}

export default HeroSection