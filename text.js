// // BT

// A blockchain is a distributed, immutable digital ledger that records transactions across many computers in a network. 
// Each record (called a block) contains a list of transactions, and once added, it cannot be changed 
// — ensuring transparency, security, and decentralization.

// Decentralized: No central authority controls it. Every participant has a copy.
// Immutable: Once a block is confirmed, it can’t be modified.
// Transparent: All transactions are publicly verifiable.
// Secure: Uses cryptographic algorithms to prevent tampering.

// //-------------------------------------------------------------------------
// MetaMask is a cryptocurrency wallet and a gateway to blockchain applications (especially Ethereum-based). It’s a browser extension or mobile app that allows users to:
// Store and manage crypto assets (like ETH, tokens, NFTs)
// Connect to decentralized applications (DApps)
// Send and receive transactions securely

// In simple terms:
// MetaMask is your digital wallet + login system for interacting with the blockchain.

// //-------------------------------------------------------------------------
// A smart contract is a self-executing program stored on the blockchain that automatically runs when certain conditions are met.
// It removes the need for intermediaries (like banks or brokers).

// Example:
// A simple smart contract for selling an NFT might say:
// “If buyer sends 1 ETH to this address, transfer the NFT to the buyer.”
// Once deployed, it executes automatically — no one can alter it.

// Properties:
// Immutable once deployed
// Transparent (code is public)
// Trustless (doesn’t rely on a middleman)
// Platform:
// Most smart contracts are written and deployed on the Ethereum blockchain.

// //-------------------------------------------------------------------------

// Every time you perform an operation on a blockchain (like sending crypto, deploying a contract, or interacting with a DApp), you must pay a transaction fee.
// This fee compensates miners or validators who process and confirm transactions.

// Gas:

// On Ethereum, Gas measures how much computational work your transaction requires.
// Each operation (like adding, storing, looping) consumes a fixed Gas amount.
// The Gas fee is calculated as:

// Total Fee
// =
// Gas Used
// ×
// Gas Price
// Total Fee =Gas Used×Gas Price

// Gas Price:

// The amount you’re willing to pay per unit of gas (measured in Gwei).

// 1 Gwei = 0.000000001 ETH

// Example:

// If a transaction uses 21,000 gas and you set the gas price to 20 Gwei, the total fee is:
// 21,000×20=420oooGwei =0.00042ETH
// 21,000×20=420,000 Gwei =0.00042 ETH
// Why Gas Exists:
// Prevents network spam
// Rewards miners/validators
// Prioritizes transactions (higher gas = faster confirmation)
// Fee for executing blockchain operations

//-------------------------------------------------------------------------

// Remix IDE is a web-based development environment used to write, compile, deploy, and test Solidity smart contracts on the Ethereum blockchain.

// Feature	Description
// Solidity Editor	Write and edit smart contract code in Solidity.
// Compiler	Compile the Solidity code into bytecode (machine-readable format).
// Deploy & Run Module	Deploy your smart contracts on test networks or local blockchain environments (like Ganache) using MetaMask.
// Debugger	Step through transactions to inspect variables and state changes.
// File Explorer	Manage multiple Solidity files and projects.
// Integration	Works seamlessly with MetaMask — you can deploy contracts directly to the blockchain.

// A hash value is a unique, fixed-length string generated from data using a cryptographic hash function (like SHA-256 or Keccak-256).
// It acts as a digital fingerprint for the data.
// A hash is a one-way mathematical function that converts any input (like a transaction, file, or block) into a unique output code.
// Even a tiny change in input data will completely change the hash — making it easy to detect tampering
// All this data is hashed together → produces a unique hash (say b47f...123).
// If any transaction changes, the hash changes → and the chain breaks.
// This immutability makes the blockchain trustless and tamper-proof.


// Purpose	Description
// Block Identification	Each block has a unique hash that represents all the data inside it.
// Data Integrity	If even one transaction changes, the block’s hash changes — making tampering detectable.
// Linking Blocks	Each block contains the previous block’s hash, forming a secure “chain” — hence, blockchain.
// Proof of Work (Mining)	Miners repeatedly hash data to find a valid hash that meets specific difficulty conditions.
// Digital Signatures	Transactions are signed using cryptographic hash algorithms for authentication.


//-------------------------------------------------------------------------
//code -

// (a) The Ether (actual coins) is sent to the contract’s own wallet address.
// (b) The contract records your deposit in the balances mapping for reference.
// Where the Ether actually sits: Inside the smart contract’s Ethereum address.
// Where your personal deposit info is stored: Inside the balances mapping (blockchain storage variable).
// Who controls that Ether: Only the smart contract’s functions (no one can withdraw unless coded to).

// 1. Mapping
// Keeps track of how much Ether each address has deposited.

// Example:
// If you deposit 2 ETH, it records balances[YourAddress] = 2 ether.

// 2. deposit

// Marked payable so users can send Ether with this function.
// msg.sender = the person calling the function.
// msg.value = how much Ether they sent.
// Adds that value to their balance.

// 3. withdraw

// Checks if the user has enough balance.
// Subtracts the withdrawal amount from their balance.
// Sends the Ether back to their wallet.

// 4. getbal
// Returns the total Ether stored in the contract (not per user).
// Divided by 1e18 to convert wei → Ether.

// Example:
// If 3 users deposit a total of 5 ETH → getBal() returns 5.

//-------------------------------------------------------------------------

// A struct (short for structure) is a custom data type in Solidity that allows you to group multiple related variables into a single, logical unit.
// uint variables can only store zero and positive whole numbers.
// Struct Definition:
// struct Student {
//     int ID;
//     string fName;
//     string lName;
//     int marks;
// }


// Defines what a “student record” looks like.

// Each student has:

// ID → unique integer

// fName, lName → name strings

// marks → score

// 2. State Variables:
// address owner;
// int public stdCount = 0;
// mapping(int => Student) public stdRecords;


// owner: who deployed the contract (only they can modify data).

// stdCount: keeps track of how many students are added.

// stdRecords: stores all student records (like a database).

// 3. Modifier – onlyOwner:
// modifier onlyOwner {
//     require(owner == msg.sender);
//     _;
// }


// Restricts functions so that only the owner can call them.

// Used for security — prevents unauthorized updates.

// 4. Constructor:
// constructor() {
//     owner = msg.sender;
// }


// Sets the contract deployer as the owner automatically.

// 5. Add Student Records:
// function addNewRecords(int _ID, string memory _fName, string memory _lName, int _marks)
//     public onlyOwner {
//     stdCount = stdCount + 1;
//     stdRecords[stdCount] = Student(_ID, _fName, _lName, _marks);
// }


// Adds a new student entry.

// Increments stdCount and stores data in the mapping.

// Example:
// If you call:

// addNewRecords(101, "Ronak", "Patel", 92)


// It adds this record under stdRecords[1].