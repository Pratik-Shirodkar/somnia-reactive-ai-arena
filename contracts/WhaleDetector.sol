// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "./ArenaRegistry.sol";

interface ISomniaEventHandler {
    function onEvent(
        address emitter,
        bytes32[] calldata eventTopics,
        bytes calldata data
    ) external;
}

interface ISomniaReactivityPrecompile {
    struct SubscriptionData {
        bytes32[4] eventTopics;
        address emitter;
        address handlerContractAddress;
        bytes4 handlerFunctionSelector;
        uint256 priorityFeePerGas;
        uint256 maxFeePerGas;
        uint256 gasLimit;
        bool isGuaranteed;
        bool isCoalesced;
    }

    function createSubscription(SubscriptionData calldata data) external returns (uint256);
}

/**
 * @title WhaleDetector
 * @notice Somnia Reactive Event Handler that detects large ERC-20 transfers.
 *         It subscribes to Transfer(address,address,uint256) events across the network.
 */
contract WhaleDetector is ISomniaEventHandler {
    address public constant SOMNIA_REACTIVITY_PRECOMPILE = 0x6900000000000000000000000000000000000001;
    bytes32 public constant TRANSFER_SELECTOR = keccak256("Transfer(address,address,uint256)");

    ArenaRegistry public registry;
    address public owner;
    uint256 public threshold; // Minimum amount to be considered a whale

    event SubscriptionCreated(uint256 subscriptionId);
    event WhaleFound(address indexed token, address indexed from, address indexed to, uint256 amount);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor(address _registry, uint256 _threshold) {
        registry = ArenaRegistry(_registry);
        threshold = _threshold;
        owner = msg.sender;
    }

    function setThreshold(uint256 _threshold) external onlyOwner {
        threshold = _threshold;
    }

    /**
     * @notice Called by Somnia validators when a Transfer event fires.
     */
    function onEvent(
        address emitter,
        bytes32[] calldata eventTopics,
        bytes calldata data
    ) external override {
        // We only care about Transfer events
        if (eventTopics.length >= 1 && eventTopics[0] == TRANSFER_SELECTOR) {
            // Transfer(address from, address to, uint256 value)
            // Topic[1] = from, Topic[2] = to
            // data = value (if not indexed)
            
            uint256 amount;
            if (data.length >= 32) {
                amount = abi.decode(data, (uint256));
            } else if (eventTopics.length >= 4) {
                amount = uint256(eventTopics[3]);
            }

            if (amount >= threshold) {
                address from = address(uint160(uint256(eventTopics[1])));
                address to = address(uint160(uint256(eventTopics[2])));
                
                // Log to registry
                registry.logWhaleAlert(from, amount, "On-chain detection");
                emit WhaleFound(emitter, from, to, amount);
            }
        }
    }

    /**
     * @notice Subscribe to all Transfer events on the network
     *         emitter = address(0) means wildcard for any contract
     */
    function subscribeToTransfers() external onlyOwner {
        ISomniaReactivityPrecompile.SubscriptionData memory subData = ISomniaReactivityPrecompile.SubscriptionData({
            eventTopics: [TRANSFER_SELECTOR, bytes32(0), bytes32(0), bytes32(0)],
            emitter: address(0), // Wildcard
            handlerContractAddress: address(this),
            handlerFunctionSelector: ISomniaEventHandler.onEvent.selector,
            priorityFeePerGas: 2 gwei,
            maxFeePerGas: 10 gwei,
            gasLimit: 2_000_000,
            isGuaranteed: true,
            isCoalesced: false
        });

        uint256 subscriptionId = ISomniaReactivityPrecompile(SOMNIA_REACTIVITY_PRECOMPILE).createSubscription(subData);
        emit SubscriptionCreated(subscriptionId);
    }

    receive() external payable {}
}
