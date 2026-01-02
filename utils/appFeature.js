import {ethers} from "ethers";
import Web3Modal from "web3modal"

import {BooTokenABI,BooTokenAddress,LifeTokenABI,LifeTokenAddress,SingleSwapTokenABI,SingleSwapTokenAddress,SwapMultiHopABI,SwapMultiHopAddress,IWETHABI,IWETHAddress} from "../context/constants";
import ERC20 from "../context/ERC20.json";
const DAIAddress = "0x6B175474E89094C44Da98b954EedeAC495271d0F";
// check if wallet is connected and returns connected account address

export const checkIfWalletConnected = async () =>{
    try {
        if (!window.ethereum) return console.log("Install MetaMask");
        const accounts = await window.ethereum.request({
            method: "eth_accounts",
        });
        if(accounts.length){
            const firstAccount = accounts[0];
            console.log("you are connected to metamask");
            return firstAccount;
        }else{
            console.log("you are not connected to metamask");
        }
        
    } catch (error) {
        console.log(error);
    }
}

// connect wallet
export const connectWallet = async () =>{
    try {
        if (!window.ethereum) return console.log("Install MetaMask");
        const accounts = await window.ethereum.request({
            method: "eth_requestAccounts",
        });
        const firstAccount = accounts[0];
        return firstAccount;
    } catch (error) {
        console.log(error);
    }
}
// connect and intercat with contracts-----------
//fetching boo contract
export const fetchBooContract = (signerOrProvider) => new ethers.Contract(BooTokenAddress,BooTokenABI,signerOrProvider);
// connecting with BOO Token
export const connectWithBooToken = async () =>{
    try {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchBooContract(signer);
        return contract;
    } catch (error) {
        console.log(error);
    }
}

//fetching Life contract
export const fetchLifeContract = (signerOrProvider) => new ethers.Contract(LifeTokenAddress, LifeTokenABI, signerOrProvider);
// connecting with Life Token
export const connectWithLifeToken = async () => {
    try {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchLifeContract(signer);
        return contract;
    } catch (error) {
        console.log(error);
    }
}
//fetching Single Swap contract
export const fetchSingleSwapContract = (signerOrProvider) => new ethers.Contract(SingleSwapTokenAddress, SingleSwapTokenABI, signerOrProvider);
// connecting with Single Swap Token
export const connectWithSingleSwapContract = async () => {
    try {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchSingleSwapContract(signer);
        return contract;
    } catch (error) {
        console.log(error);
    }
}

// //fetching SwapMultiHop contract
// export const fetchSwapMultiHopContract = (signerOrProvider) => new ethers.Contract(SwapMultiHopAddress, SwapMultiHopABI, signerOrProvider);
// // connecting with  SwapMultiHop Token
// export const connectWithSwapMultiHopContract = async () => {
//     try {
//         const web3Modal = new Web3Modal();
//         const connection = await web3Modal.connect();
//         const provider = new ethers.providers.Web3Provider(connection);
//         const signer = provider.getSigner();
//         const contract = fetchSwapMultiHopContract(signer);
//         return contract;
//     } catch (error) {
//         console.log(error);
//     }
// }
//fetching IWETH contract
//IWTH TOKEN FETCHING
export const fetchIWTHContract = (signerOrProvider) =>
    new ethers.Contract(IWETHAddress, IWETHABI, signerOrProvider);

//CONNECTING With SingleSwapToken TOKEN CONTRACT
export const connectingWithIWTHToken = async () => {
    try {
        const web3modal = new Web3Modal();
        const connection = await web3modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchIWTHContract(signer);
        return contract;
    } catch (error) {
        console.log(error);
    }
};
//fetching DAI contract
export const fetchDAIContract = (signerOrProvider) => new ethers.Contract(DAIAddress, IWETHABI, signerOrProvider);





// connecting with DAI Token
export const connectWithDAIContract = async () => {
    try {
        const web3Modal = new Web3Modal();
        const connection = await web3Modal.connect();
        const provider = new ethers.providers.Web3Provider(connection);
        const signer = provider.getSigner();
        const contract = fetchDAIContract(signer);
        return contract;
    } catch (error) {
        console.log(error);
    }
}



