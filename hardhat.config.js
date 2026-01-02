// require("@nomicfoundation/hardhat-toolbox");

// const { noSSR } = require("next/dynamic");

// /** @type import('hardhat/config').HardhatUserConfig */
// module.exports = {
//   solidity:{
//     compilers: [
//       {
//         version: "0.7.6",
//         settings: {
//           evmVersion: "istanbul",
//           optimizer: {
//             enabled: true,
//             runs: 1000,
//           },
//         },
//       },
//     ],
//   },
//   // defaultNetwork:"ganache",
//   networks:{
//     hardhat:{
//       forking:{
//         url:"https://eth-mainnet.g.alchemy.com/v2/iCO4AIPFfafnfnP3iLl0X1ohqPS2nY6f"
//       }
//     },
//     ganache:{
//       url: "HTTP://127.0.0.1:7545",
     
//     }
//   }
// };
require("@nomiclabs/hardhat-waffle");
module.exports = {
  solidity: {
    version: "0.7.6",
    settings: {
      optimizer: {
        enabled: true,
        runs: 5000,
        details: { yul: false },
      },
    },
  },
  // defaultNetwork:"ganache",
  networks:{
    hardhat:{
      forking:{
        url:"https://eth-mainnet.g.alchemy.com/v2/iCO4AIPFfafnfnP3iLl0X1ohqPS2nY6f",
        accounts: [`0x${"ac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"}`,],
      },
    },
    ganache:{
      url: "HTTP://127.0.0.1:7545",
     
    }
  }
};