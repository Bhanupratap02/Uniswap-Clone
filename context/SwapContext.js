import React, { useState, useEffect, useRef } from 'react'
import { ethers, BigNumber, utils } from "ethers";
import Web3Modal from "web3modal";
import { Token, CurrencyAmount, TradeType, Percent } from "@uniswap/sdk-core"


import { IWETHABI } from "./constants";
import ERC20 from "./ERC20.json";

import { checkIfWalletConnected, connectWallet, connectWithBooToken, connectWithLifeToken, connectWithSingleSwapContract, connectingWithIWTHToken, connectWithDAIContract } from "../utils/appFeature";
import { getPrice } from "../utils/FetchPrice";
import { SwapUpdatePrice } from "../utils/SwapUpdatePrice"
export const SwapTokenContext = React.createContext();

export const SwapTokenContextProvider = ({ children }) => {
    const dataFetchedRef = useRef(false)
    const [account, setAccount] = useState("");
    const [ether, setEther] = useState("");
    const [networkConnected, setNetworkConnected] = useState("");
    const [weth9, setWeth9] = useState(null);
    const [dai, setDai] = useState(null);

    const [tokenData, setTokenData] = useState([]);

    const addToken = [
        "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
        "0xdAC17F958D2ee523a2206206994597C13D831ec7",
        "0xB8c77482e45F1F44dE1745F52C74426C631bDD52",
        "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0",
        "0x6B175474E89094C44Da98b954EedeAC495271d0F",
        "0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE",
        "0x4Fabb145d64652a948d72533023f6E7A623C7C53",
        "0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984",
        "0x514910771AF9Ca656af840dff83E8264EcF986CA",
    ];
    //Fetch Data
    const fetchData = async () => {
        try {
            //get user account
            const userAccount = await checkIfWalletConnected();
            setAccount(userAccount);
            //create provider
            const web3Modal = new Web3Modal();
            const connection = await web3Modal.connect();
            const provider = new ethers.providers.Web3Provider(connection);
            //check balance 
            const balance = await provider.getBalance(userAccount);
            const convertBal = BigNumber.from(balance).toString();
            const ethValue = ethers.utils.formatEther(convertBal)
            setEther(ethValue);
            // get network
            const network = await provider.getNetwork();
            setNetworkConnected(network.name);
            // ALl Token Balance  and data
            addToken.map(async (item, i) => {
                const contract = new ethers.Contract(item, ERC20.abi, provider);;
                const userBalance = await contract.balanceOf(userAccount);
                const convertedTokenBal = ethers.utils.formatEther(userBalance);
                const name = await contract.name();
                const symbol = await contract.symbol();
                const tokenInfo = {
                    name: name,
                    symbol: symbol,
                    tokenBalance: convertedTokenBal,
                    tokenAddress:item
                }
                // console.log(tokenInfo);
                setTokenData(tokenData => [...tokenData, tokenInfo]);
            });
            // dai bal
            const wethContract = await connectingWithIWTHToken();
            const wethBal = await wethContract.balanceOf(userAccount);
            const wethToken = BigNumber.from(wethBal).toString();
            const convertedTokenBal = ethers.utils.formatEther(wethToken);
            setWeth9(convertedTokenBal);
            const daiContract = await connectWithDAIContract();
            const daiBal = await daiContract.balanceOf(userAccount);
            const daiToken = BigNumber.from(daiBal).toString();
            const converteddaiBal = ethers.utils.formatEther(daiToken);
            setDai(converteddaiBal);
        } catch (error) {
            console.log(error.message);
        }
    }
    useEffect(() => {
        if (dataFetchedRef.current) return;
        dataFetchedRef.current = true;
        fetchData();
    }, []);

    const singleSwapToken = async ({ token1, token2, swapAmount }) => {
        console.log(
            token1.tokenAddress.tokenAddress,
            token2.tokenAddress.tokenAddress,
            swapAmount
        );
        try {
            let singleSwapToken;
            let weth;
            let dai;
            singleSwapToken = await connectWithSingleSwapContract()
            weth = await connectingWithIWTHToken();
            dai = await connectWithDAIContract();
            console.log(weth, dai);
            const decimal0 = 18;
            const inputAmount = swapAmount
            const amountIn = ethers.utils.parseUnits(inputAmount.toString(), decimal0);
            console.log(amountIn);
            await weth.deposit({ value: amountIn });
            await weth.approve(singleSwapToken.address, amountIn);

            // swap
            const transaction = await singleSwapToken.swapExactInputSingle
            (   token1.tokenAddress.tokenAddress,
                token2.tokenAddress.tokenAddress, 
                amountIn, {
                gasLimit: 300000,
            });
            await transaction.wait();
            console.log(transaction);
            const balance = await dai.balanceOf(account);
            const transferAMount = BigNumber.from(balance).toString();
            const ethValue = ethers.utils.formatEther(transferAMount);
            setDai(ethValue);
            console.log("dai balance after swap:", ethValue);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <SwapTokenContext.Provider value={{
            account,
            weth9,
            dai,
            networkConnected,
            ether,
            connectWallet,
            tokenData,
            singleSwapToken,
            getPrice,
            SwapUpdatePrice
        }}>
            {children}
        </SwapTokenContext.Provider>
    )
}