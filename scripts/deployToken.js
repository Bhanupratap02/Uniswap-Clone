const { log } = require("@uniswap/smart-order-router");
const { ethers } = require("hardhat");

async function main() {
    const [owner ,signer2] = await ethers.getSigners()

    const Shoaib = await ethers.getContractFactory("Shoaib",owner);
    const shoaib = await Shoaib.deploy();
    const Rayyan = await ethers.getContractFactory("Rayyan",owner);
    const rayyan = await Rayyan.deploy();
    const PopUp = await ethers.getContractFactory("PopUp",owner);
    const popUp = await PopUp.deploy();

    await shoaib.connect(owner).mint(
        signer2.address,ethers.utils.parseEther("100000")
    );
    await rayyan.connect(owner).mint(
        signer2.address,ethers.utils.parseEther("100000")
    );
    await popUp.connect(owner).mint(
        signer2.address,ethers.utils.parseEther("100000")
    );

    console.log("shoaibAddress=", `'${shoaib.address}'`);
    console.log("rayyanAddrss=", `'${rayyan.address}'`);
    console.log("popUpAddress=", `'${popUp.address}'`);
}
/*
  npx hardhat run --network localhost scripts/deployToken.js
  */
 main()
 .then(()=> process.exit(0))
 .catch((error) =>{
    console.log(error)
    process.exit(1);
 })