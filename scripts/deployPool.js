
//contract addresses
wethAddress = '0xAe9Ed85dE2670e3112590a2BB17b7283ddF44d9c'
factoryAddress = '0xD1760AA0FCD9e64bA4ea43399Ad789CFd63C7809'
swapRouterAddress = '0x75b0B516B47A27b1819D21B26203Abf314d42CCE'
nftDescriptorAddress = '0x906B067e392e2c5f9E4f101f36C0b8CdA4885EBf'
positionDescriptorAddress = '0xD94A92749C0bb33c4e4bA7980c6dAD0e3eFfb720'
positionManagerAddress = '0xDf951d2061b12922BFbF22cb17B17f3b39183570'

//Token Addresses
shoaibAddress = '0x4f42528B7bF8Da96516bECb22c1c6f53a8Ac7312'
rayyanAddrss = '0x8f119cd256a0FfFeed643E830ADCD9767a1d517F'
popUpAddress = '0xe14058B1c3def306e2cb37535647A04De03Db092'

const artifacts = {
    UniswapV3Factory: require("@uniswap/v3-core/artifacts/contracts/UniswapV3Factory.sol/UniswapV3Factory.json"),
    NonfungiblePositionManager: require("@uniswap/v3-periphery/artifacts/contracts/NonfungiblePositionManager.sol/NonfungiblePositionManager.json")
};


const { Contract, BigNumber } = require("ethers");

const bn = require("bignumber.js");
const { ethers } = require("hardhat")
const { log } = require("@uniswap/smart-order-router")
bn.config({ EXPONENTIAL_AT: 999999, DECIMAL_PLACES: 40 });

const MAINNET_URL = "https://eth-mainnet.g.alchemy.com/v2/iCO4AIPFfafnfnP3iLl0X1ohqPS2nY6f";

const provider = new ethers.providers.JsonRpcProvider(MAINNET_URL);



function encodePriceSqrt(reserve0, reserve1) {
    return BigNumber.from(
        new bn(reserve1.toString())
            .div(reserve0.toString())
            .sqrt()
            .multipliedBy(new bn(2).pow(96))
            .integerValue(3)
            .toString()
    )
}

const nonfungiblePositionManager = new Contract(
    positionManagerAddress,
    artifacts.NonfungiblePositionManager.abi,
    provider
);
const factory = new Contract(
    factoryAddress,
    artifacts.UniswapV3Factory.abi,
    provider
);

async function deployPool(token0, token1, fee, price) {
    const [owner] = await ethers.getSigners();
  const create =  await nonfungiblePositionManager
        .connect(owner)
        .createAndInitializePoolIfNecessary(token0, token1, fee, price, {
            gasLimit: 5000000
        });
         console.log(create);
    const poolAddress = await factory.connect(owner).getPool(token0, token1, fee);
    return poolAddress;


}

async function main() {
 
    const shoRay = await deployPool(shoaibAddress, rayyanAddrss, 500, encodePriceSqrt(1, 1)
    );

    console.log("SHO_RAY",`${shoRay}`);
}

/*
  npx hardhat run --network localhost scripts/deployPool.js
  */

  main()
  .then(()=> process.exit(0))
  .catch((error)=>{
    console.log(error);
    process.exit(1);
  })