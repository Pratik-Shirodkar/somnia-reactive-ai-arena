// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/**
 * @title ArenaRegistry
 * @notice Central registry for the AI Trading Arena.
 *         Logs whale alerts detected on-chain and AI consensus results.
 */
contract ArenaRegistry {
    struct WhaleAlert {
        address whale;
        uint256 amount;
        uint256 timestamp;
        string txHash;
    }

    struct Consensus {
        uint256 alertId;
        string bullArgument;
        string bearArgument;
        string verdict; // "BUY", "SELL", "HOLD"
        uint256 timestamp;
    }

    address public owner;
    address public detector;
    address public backend;

    uint256 public nextAlertId;
    mapping(uint256 => WhaleAlert) public alerts;
    mapping(uint256 => Consensus) public consensuses;

    event WhaleDetected(uint256 indexed alertId, address indexed whale, uint256 amount, uint256 timestamp);
    event ConsensusReached(uint256 indexed alertId, string verdict, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier onlyAuthorized() {
        require(msg.sender == detector || msg.sender == backend || msg.sender == owner, "Not authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function setDetector(address _detector) external onlyOwner {
        detector = _detector;
    }

    function setBackend(address _backend) external onlyOwner {
        backend = _backend;
    }

    function logWhaleAlert(address _whale, uint256 _amount, string calldata _txHash) external onlyAuthorized returns (uint256) {
        uint256 alertId = nextAlertId++;
        alerts[alertId] = WhaleAlert({
            whale: _whale,
            amount: _amount,
            timestamp: block.timestamp,
            txHash: _txHash
        });

        emit WhaleDetected(alertId, _whale, _amount, block.timestamp);
        return alertId;
    }

    function logConsensus(uint256 _alertId, string calldata _bull, string calldata _bear, string calldata _verdict) external onlyAuthorized {
        consensuses[_alertId] = Consensus({
            alertId: _alertId,
            bullArgument: _bull,
            bearArgument: _bear,
            verdict: _verdict,
            timestamp: block.timestamp
        });

        emit ConsensusReached(_alertId, _verdict, block.timestamp);
    }

    function getAlert(uint256 _alertId) external view returns (WhaleAlert memory) {
        return alerts[_alertId];
    }

    function getConsensus(uint256 _alertId) external view returns (Consensus memory) {
        return consensuses[_alertId];
    }
}
