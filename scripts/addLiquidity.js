//contract addresses
wethAddress = '0xAe9Ed85dE2670e3112590a2BB17b7283ddF44d9c'
factoryAddress = '0xD1760AA0FCD9e64bA4ea43399Ad789CFd63C7809'
swapRouterAddress = '0x75b0B516B47A27b1819D21B26203Abf314d42CCE'
nftDescriptorAddress = '0x906B067e392e2c5f9E4f101f36C0b8CdA4885EBf'
positionDescriptorAddress = '0xD94A92749C0bb33c4e4bA7980c6dAD0e3eFfb720'
positionManagerAddress = '0xDf951d2061b12922BFbF22cb17B17f3b39183570'

SHO_RAY = "0xDAaAF75cf458fC344bdcA1CC653B8eE371b78aAA"
//Token Addresses
shoaibAddress = '0x4f42528B7bF8Da96516bECb22c1c6f53a8Ac7312'
rayyanAddrss = '0x8f119cd256a0FfFeed643E830ADCD9767a1d517F'
popUpAddress = '0xe14058B1c3def306e2cb37535647A04De03Db092'

const artifacts = {
    NonfungiblePositionManager: require("@uniswap/v3-periphery/artifacts/contracts/NonfungiblePositionManager.sol/NonfungiblePositionManager.json"),
    Shoaib: require("../artifacts/contracts/Shoaib.sol/Shoaib.json"),
    Rayyan: require("../artifacts/contracts/Rayyan.sol/Rayyan.json"),
    UniswapV3Pool: require("@uniswap/v3-core/artifacts/contracts/UniswapV3Pool.sol/UniswapV3Pool.json"),
};

const { Contract } = require("ethers");
const { Token } = require("@uniswap/sdk-core");
const { Pool, Position, nearestUsableTick } = require("@uniswap/v3-sdk");
const { ethers } = require("hardhat")

async function getPoolData(poolContract) {
    const [tickSpacing, fee, liquidity, slot0] = await Promise.all([
        poolContract.tickSpacing(),
        poolContract.fee(),
        poolContract.liquidity(),
        poolContract.slot0(),
    ]);



    return {
        tickSpacing: tickSpacing,
        fee: fee,
        liquidity: liquidity,
        sqrtPricex96: slot0[0],
        tick: slot0[1]
    }
}

async function main() {
    const [owner, signer2] = await ethers.getSigners();
    const provider = waffle.provider;
    const ShoaibContract = new Contract(
        shoaibAddress,
        artifacts.Shoaib.abi,
        provider
    )
    const RayyanContract = new Contract(
        rayyanAddrss,
        artifacts.Rayyan.abi,
        provider
    )
}
/*
  npx hardhat run --network localhost scripts/addLiquidity.js
  */

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });