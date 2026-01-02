import React , {useState,useEffect,useContext} from 'react'
import Image from "next/image"
import Link from "next/link"
import {SwapTokenContext} from "../../context/SwapContext"
import Style from "./Navbar.module.css";
import images from "../../assets";
import {Model,TokenList} from "../index";
const Navbar = () => {

  const { ether, account, networkConnected, connectWallet, tokenData } = useContext(SwapTokenContext);

  // items for menu in the navbar
  const menuItems = [
    {
      name:"Swap",
      link:"/"
    },
    {
      name: "Tokens",
      link: "/Tokens"
    },
    {
      name: "Pools",
      link: "/Pools"
    }
  ]
   // component states
   const [openModel, setOpenModel] = useState(false);
   const [openTokenBox, setOpenTokenBox] = useState(false);
  //  const [account, setAccount] = useState(false)
  return (
    <div style={Style.bg}>
      <div className={Style.NavBar}>
        <div className={Style.NavBar_box}>
          {/* Left Side of Navbar */}
          <div className={Style.NavBar_box_left}>
            {/* logo image */}
            <div className={Style.NavBar_box_left_img}>
              <Image src={images.uniswap} alt="logo" width={50} height={50} />
            </div>
            {/* Menu items */}
            <div className={Style.NavBar_box_left_menu}>
              {menuItems.map((item, index) => (
                <Link key={index} href={{ pathname: `${item.link}` }}>
                  <p className={Style.NavBar_box_left_menu_item}>{item.name}</p>
                </Link>
              ))}
            </div>
          </div>
          {/* Middle section navbar */}
          <div className={Style.NavBar_box_middle}>
            <div className={Style.NavBar_box_middle_search}>
              <div className={Style.NavBar_box_middle_search_img}>
                <Image src={images.search} alt="search" width={20} height={20} />
              </div>
              {/* Input box part */}
              <input type="text" placeholder='Search Token' />
            </div>
          </div>
          {/* Right side of navbar */}
          <div className={Style.NavBar_box_right}>

            <div className={Style.NavBar_box_right_box}>
              <div className={Style.NavBar_box_right_box_img}>
                <Image src={images.ether} alt="Network"
                  height={30} width={30}
                />
              </div>
              <p>{networkConnected}</p>
            </div>
            {account ? 
            (<button onClick={() => setOpenTokenBox(true)}>{account.slice(0,20)}....</button>
            ) : (
              <button onClick={() => setOpenModel(true)}>Connect</button>)}

            {openModel && (<Model setOpenModel={setOpenModel} connectWallet={connectWallet} />)}
          </div>
        </div>
        {/* Token List Component */}
        {openTokenBox && (<TokenList tokenData={tokenData} setOpenTokenBox={setOpenTokenBox} />)}
      </div>
    </div>
 
  )
}

export default Navbar