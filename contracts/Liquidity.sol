// //SPDX-License-Identifier:GPL -2.0-or-later
// pragma solidity >=0.7.0 <0.9.0;
// pragma abicoder v2;
// import '@uniswap/v3-core/contracts/interfaces/IUniswapV3Pool.sol';
// import '@uniswap/v3-core/contracts/libraries/TickMath.sol';
// import '@openzeppelin/contracts/token/ERC721/IERC721Receiver.sol';
// // import '@uniswap/v3-periphery/contracts/interfaces/ISwapRouter.sol';
// import '@uniswap/v3-periphery/contracts/interfaces/INonfungiblePositionManager.sol';
// import '@uniswap/v3-periphery/contracts/libraries/TransferHelper.sol';
// import '@uniswap/v3-periphery/contracts/base/LiquidityManagement.sol';
// import "hardhat/console.sol";

// contract LiquidityExamples is IERC721Receiver {
//      address public constant DAI = 0x6B175474E89094C44Da98b954EedeAC495271d0F;
//     address public constant USDC = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48;

//     //0.01% fee
//     uint24 public constant poolFee = 100;
//      INonfungiblePositionManager public nonfungiblePositionManager = 
//         INonfungiblePositionManager(0xC36442b4a4522E871399CD717aBDD847Ab11FE88);

//         // @notice Represents the deposit of an nft
//           struct Deposit {
//             address owner;
//             uint128 liquidity;
//             address token0;
//             address token1;
//           }
//         // @dev deposits[tokenId] => Deposit
//         mapping(uint256 => Deposit) public deposits;
//         // store the token id used in this example
//         uint256 public tokenId;
//     // Implementing onERC721Received so this contract coan receive custody of erc721 token 
//       function onERC721Received(address operator,address,uint256 _tokenId,bytes calldata) external override returns (bytes4){
//         // get position inforamation
//            _createDeposit(operator,_tokenId);
//            return this.onERC721Received.selector;
//       }
//      function _createDeposit(address owner,uint256 _tokenId) internal {
//         (, ,address token0, address token1, , , ,uint128 liquidity, , , ,) = nonfungiblePositionManager.positions(_tokenId);
//            //   set the owner and data for position
//     //    operator is msg.sender
//           deposits[_tokenId] = Deposit({
//             owner: owner,
//             liquidity: liquidity,
//             token0: token0,
//             token1: token1
//         });
//         console.log("Token id ",_tokenId);
//         console.log("Liquidity",liquidity);
//         tokenId = _tokenId;
//      }
 
      

//     function mintNewPosition() external returns (
//         uint256 _tokenId,
//         uint256 liquidity,
//         uint256 amount0,
//         uint256 amount1
//     ){
//           // For this example, we will provide equal amounts of liquidity in both assets.
//         // Providing liquidity in both assets means liquidity will be earning fees and is considered in-range.
//         uint256 amount0ToMint = 100 * 1e18;
//         uint256 amount1ToMint = 100 * 1e6;
//         // Approve the position manager
//         TransferHelper.safeApprove(DAI, address(nonfungiblePositionManager), amount0ToMint);
//         TransferHelper.safeApprove(USDC, address(nonfungiblePositionManager), amount1ToMint);
        
//         INonfungiblePositionManager.MintParams memory params
//         = INonfungiblePositionManager.MintParams({
//             token0:DAI,
//             token1:USDC,
//             fee:poolFee,
//             //By using TickMath.MIN_TICK and TickMath.MAX_TICK, we are providing liquidity across the whole range of the pool. In production you may want to specify a more concentrated position.
//             tickLower:TickMath.MIN_TICK,
//             tickUpper:TickMath.MAX_TICK,
//             amount0Desired:amount0ToMint,
//             amount1Desired:amount1ToMint,
//             amount0Min:0,
//             amount1Min:0,
//             recipient:address(this),
//             deadline:block.timestamp
//         });
//     // Note that  the pool defined by DAI/USDC and fee tier 0.01% must already be created anf initialized in order to mint
//     (_tokenId,liquidity,amount0,amount1) = nonfungiblePositionManager.mint(params);

//     // create a deposit
//     _createDeposit(msg.sender, _tokenId);

//     // remove allowance and refund in both assets

//     if(amount0 < amount0ToMint){
//         TransferHelper.safeApprove(DAI,address(nonfungiblePositionManager) ,0);
//         uint256 refund0 = amount0ToMint - amount0;
//         TransferHelper.safeTransfer(DAI, msg.sender,refund0);
//     }
//     if(amount1 < amount1ToMint){
//         TransferHelper.safeApprove(USDC,address(nonfungiblePositionManager) ,0);
//         uint256 refund1 = amount1ToMint - amount1;
//         TransferHelper.safeTransfer(DAI, msg.sender,refund1);
//     }
//     }

//     /// @notice Collects the fees associated with provided liquidity
//     /// @dev The contract must hold the erc721 token before it can collect fees
//     // / @return amount0 The amount of fees collected in token0
//     // / @return amount1 The amount of fees collected in token1
//    function collectALlfees() external returns (
//     uint256 amount0,
//     uint256 amount1
//    ){
//     // set amount0Max and amount1Max to uint256.max to collect all fees
//    // alternatively can set recipient to msg.sender and avoid another transaction in `sendToOwner`
//    INonfungiblePositionManager.CollectParams memory params =
//             INonfungiblePositionManager.CollectParams({
//                 tokenId: tokenId,
//                 recipient: address(this),
//                 amount0Max: type(uint128).max,
//                 amount1Max: type(uint128).max
//             });
//    ( amount0, amount1) = nonfungiblePositionManager.collect(params);

//    console.log("fee 0",amount0);
//    console.log("fee 1",amount1);
//    }


//   function increaseLiquidityCurrentRange(uint256 amountAdd0,uint256 amountAdd1) external returns(
//     uint128 liquidity,
//     uint256 amount0,
//     uint256 amount1
//   ){

//    TransferHelper.safeTransferFrom(DAI, msg.sender,address(this),amountAdd0);
//    TransferHelper.safeTransferFrom(USDC, msg.sender,address(this),amountAdd1);

//    TransferHelper.safeApprove(DAI,address(nonfungiblePositionManager),amountAdd0);
//    TransferHelper.safeApprove(USDC,address(nonfungiblePositionManager),amountAdd1);

// INonfungiblePositionManager.IncreaseLiquidityParams memory params
// = INonfungiblePositionManager.IncreaseLiquidityParams({
//     tokenId:tokenId,
//     amount0Desired:amountAdd0,
//     amount1Desired:amountAdd1,
//     amount0Min:0,
//     amount1Min:0,
//     deadline:block.timestamp
// });

// (liquidity,amount0,amount1) = nonfungiblePositionManager.increaseLiquidity(params);
// console.log("liquidity",liquidity);
// console.log("amount 0",amount0);
// console.log("amount 1",amount1);

//   }

//  //  returns liquidity of a given token

//  function getLiquidity(uint256 _tokenId) external view returns(uint128){
//     (
//     ,
//     ,
//     ,
//     ,
//     ,
//     ,
//     ,
//     uint128 liquidity,
//     ,
//     ,
//     ,
//     )=nonfungiblePositionManager.positions(_tokenId);
//     return liquidity;
//  } 

// function decreaseLiquidity(uint128 liquidity) external returns(uint256 amount0,uint256 amount1){
// INonfungiblePositionManager.DecreaseLiquidityParams memory params =
// INonfungiblePositionManager.DecreaseLiquidityParams({
//     tokenId:tokenId,
//     liquidity:liquidity,
//     amount0Min:0,
//     amount1Min:0,
//     deadline:block.timestamp
// });

// (amount0,amount1) = nonfungiblePositionManager.decreaseLiquidity(params);
// console.log("amount 0",amount0);
// console.log("amount 1",amount1);
// }



// }

