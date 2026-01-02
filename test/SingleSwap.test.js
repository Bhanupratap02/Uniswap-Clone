const { expect } = require("chai");
const { ethers } = require("hardhat");


const DAI = "0x6B175474E89094C44Da98b954EedeAC495271d0F";
const WETH9 = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2";
const USDC = "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48";

describe("SingleSwapToken", () => {
    let singleSwapToken;
    let accounts;
    let weth;
    let dai;
    let usdc;
    // this before section code run every time before testing of any section
    before(async () => {
        // Get the ContractFactory and Signers here.
        accounts = await ethers.getSigners(1);
        const SingleSwapToken = await ethers.getContractFactory("SingleSwapToken");

        // To deploy our contract, we just have to call .deploy() and await
        // its deployed() method, which happens once its transaction has been
        // mined.
        singleSwapToken = await SingleSwapToken.deploy();
        await singleSwapToken.deployed();

        

        // Basically, it is doing the same thing, that attach do but in one line.i.e you can actually interact with an already deployed contract.
        //The getContractAt() function is part of the hardhat-ethers plugin for Hardhat, expanding the ethers object.
        weth = await ethers.getContractAt("IWETH", WETH9);
        dai = await ethers.getContractAt("IERC20", DAI);
        usdc = await ethers.getContractAt("IERC20", USDC);

    
    });

it("swapExactInputSingle",async () =>{

    // console.log("weth:", weth);
    // console.log("dai:", dai);
    // console.log("usdc", usdc);
    // console.log("singleSwapToken", singleSwapToken);
    // console.log("accounts:", accounts);
    const amountIn = 10n ** 18n;//1000000000000000000
        // deposite weth
       await weth.deposit({value:amountIn});
       // aprove the singleSwapToken smart contract so that it can swan on behalf of us
     await weth.approve(singleSwapToken.address,amountIn);
   //swap weth9 to dai using this function
    await singleSwapToken.swapExactInputSingle(amountIn);
    console.log("DAI balance",await dai.balanceOf(accounts[0].address));

});

it("swapExactOutputSingle",async () =>{
 const wethAmountInMax = 10n ** 18n;
 const daiAmountOut = 100n * 10n ** 18n;

 //deposite 
 await weth.deposit({value:wethAmountInMax});
 //aprove 
 await weth.approve(singleSwapToken.address,wethAmountInMax);
 //swap
await singleSwapToken.swapExactOutputSingle(daiAmountOut,wethAmountInMax);
console.log(accounts[0].address);
console.log(accounts[1].address);
    console.log("DAI balance of acc-0", await dai.balanceOf(accounts[0].address));
    console.log("DAI balance of acc-1", await dai.balanceOf(accounts[1].address));

});

   
})