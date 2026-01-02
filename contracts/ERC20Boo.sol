//SPDX-License-Identifier:GPL -2.0-or-later
pragma solidity >=0.7.0 < 0.9.0;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
pragma abicoder v2;
contract BooToken is ERC20{
    constructor() ERC20("Boo","Boo"){
        _mint(msg.sender,100000 * 10 ** decimals());
    }
}