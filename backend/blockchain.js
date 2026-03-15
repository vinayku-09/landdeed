// blockchain.js
const { Web3 } = require('web3');

// 1. Connect to your running Ganache
const w3 = new Web3('http://127.0.0.1:8545');

// 2. Your Ganache Account details
const ADMIN_ADDRESS = "0x7c70672dd748b0A0505a07945475a5540EA950a7";
const PRIVATE_KEY = "0xe82b45aad7a105474eaac5902dab953a853d9991d7b338cb870894a0d331b96c";

async function anchorToBlockchain(propertyId, ownerAadharHash) {
    try {
        // Get the current nonce
        const nonce = await w3.eth.getTransactionCount(ADMIN_ADDRESS);

        // Prepare the transaction data
        const landData = `PROP_ID:${propertyId}|AADHAR_HASH:${ownerAadharHash}`;
        const encodedData = w3.utils.utf8ToHex(landData);

        const tx = {
            from: ADMIN_ADDRESS,
            to: ADMIN_ADDRESS,
            value: w3.utils.toWei('0', 'ether'),
            gas: 2000000,
            gasPrice: w3.utils.toWei('50', 'gwei'),
            data: encodedData,
            nonce: nonce,
            chainId: 1337 // Standard Ganache Chain ID
        };

        // Sign the transaction
        const signedTx = await w3.eth.accounts.signTransaction(tx, PRIVATE_KEY);

        // Send the raw transaction
        const receipt = await w3.eth.sendSignedTransaction(signedTx.rawTransaction);
        
        console.log(`✅ Successfully Anchored! Block: ${receipt.blockNumber}`);
        return w3.utils.bytesToHex(receipt.transactionHash);

    } catch (error) {
        console.error(`❌ Blockchain Error:`, error);
        return null;
    }
}

module.exports = { anchorToBlockchain };