//SPDX-License-Identifier:GPL -2.0-or-later
pragma solidity >=0.7.0 <0.9.0;

// uncomment this if you are using solidty 7 or less.solidity v 8 use this by default
// this alows to use structs and nested arrays
pragma abicoder v2;

import "@uniswap/v3-periphery/contracts/libraries/TransferHelper.sol";
import "@uniswap/v3-periphery/contracts/interfaces/ISwapRouter.sol";

contract SingleSwapToken {
    ISwapRouter public constant swapRouter =
        ISwapRouter(0xE592427A0AEce92De3Edee1F18E0157C05861564);

    // address public constant token2 = 0x6B175474E89094C44Da98b954EedeAC495271d0F;
    // address public constant token1 = 0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2;
    // address public constant USDC = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48;

    /// @notice swapExactInputSingle swaps a fixed amount of token2 for a maximum possible amount of token1
    /// using the token2/token1 0.3% pool by calling `exactInputSingle` in the swap router.
    /// @dev The calling address must approve this contract to spend at least `amountIn` worth of its token1 for this function to succeed.
    /// @param amountIn The exact amount of token2 that will be swapped for token1.
    /// @return amountOut The amount of token2 received.
    function swapExactInputSingle(address token1 ,address token2, uint256 amountIn)
        external
        returns (uint256 amountOut)
    {
        //Transfering the fund to this  contract
        TransferHelper.safeTransferFrom(
            token1,
            msg.sender,
            address(this),
            amountIn
        );
        // aprove the swap router contract so that the contract can spend the token on behalf of us
        TransferHelper.safeApprove(token1, address(swapRouter), amountIn);
        // defining parameter for exactInputSingle function
        ISwapRouter.ExactInputSingleParams memory params = ISwapRouter
            .ExactInputSingleParams({
                tokenIn: token1,
                tokenOut: token2,
                fee: 3000,
                recipient: msg.sender,
                deadline: block.timestamp,
                amountIn: amountIn,
                amountOutMinimum: 0,
                sqrtPriceLimitX96: 0
            });
        // The call to `exactInputSingle` executes the swap.
        amountOut = swapRouter.exactInputSingle(params);
    }

    /// @notice swapExactOutputSingle swaps a minimum possible amount of token2 for a fixed amount of WETH.
    /// @dev The calling address must approve this contract to spend its token2 for this function to succeed. As the amount of input token2 is variable,
    /// the calling address will need to approve for a slightly higher amount, anticipating some variance.
    /// @param amountOut The exact amount of token2 to receive from the swap.
    /// @param amountInMaximum The amount of token1 we are willing to spend to receive the specified amount of token1.
    /// @return amountIn The amount of token2 actually spent in the swap.
    //this function is applicable when some one wants fixed no of output
    function swapExactOutputSingle(address token1 ,address token2,uint256 amountOut, uint256 amountInMaximum)
        external
        returns (uint256 amountIn)
    {
        //Transfering the fund to this  contract
        TransferHelper.safeTransferFrom(
            token1,
            msg.sender,
            address(this),
            amountInMaximum
        );
        // aprove the swap router contract so that the contract can spend the token on behalf of us
        TransferHelper.safeApprove(token1, address(swapRouter), amountInMaximum);
        // defining parameter for exactOutputSingle function
        ISwapRouter.ExactOutputSingleParams memory params = ISwapRouter
            .ExactOutputSingleParams({
                tokenIn: token1,
                tokenOut: token2,
                fee: 3000,
                recipient: msg.sender,
                deadline: block.timestamp,
                amountOut: amountOut,
                amountInMaximum: amountInMaximum,
                sqrtPriceLimitX96: 0
            });
        // Executes the swap returning the amountIn needed to spend to receive the desired amountOut.
        amountIn = swapRouter.exactOutputSingle(params);

        // For exact output swaps, the amountInMaximum may not have all been spent.
        // If the actual amount spent (amountIn) is less than the specified maximum amount, we must refund the msg.sender and approve the swapRouter to spend 0.
        if (amountIn < amountInMaximum) {
            TransferHelper.safeApprove(token1, address(swapRouter), 0);
            TransferHelper.safeTransfer(
                token1,
                msg.sender,
                amountInMaximum - amountIn
            );
        }
    }
}
