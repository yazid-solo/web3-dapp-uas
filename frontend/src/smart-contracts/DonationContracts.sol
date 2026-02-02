// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract DonationContract {
    struct Donation {
        address donor;
        uint256 amount;
        uint256 time;
    }

    Donation[] private donations;

    function donate() external payable {
        require(msg.value > 0, "Donation must be > 0");
        donations.push(Donation(msg.sender, msg.value, block.timestamp));
    }

    function getDonationCount() external view returns (uint256) {
        return donations.length;
    }

    function getDonation(uint256 index)
        external
        view
        returns (address donor, uint256 amount, uint256 time)
    {
        require(index < donations.length, "Index out of range");
        Donation memory d = donations[index];
        return (d.donor, d.amount, d.time);
    }
}
