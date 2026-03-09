// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract RegistroStatus {

    string public status;

    function registrarStatus(string memory _status) public {
        status = _status;
    }
}