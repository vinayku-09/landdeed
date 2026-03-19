require('dotenv').config();
const { AptosAccount, AptosClient, HexString } = require("aptos");

// 1. Setup Aptos Connection
const NODE_URL = "https://fullnode.testnet.aptoslabs.com";
const client = new AptosClient(NODE_URL);

// 2. Setup Admin Account (Your Petra Wallet)
const privateKeyHex = process.env.PETRA_PRIVATE_KEY;
const adminAccount = new AptosAccount(new HexString(privateKeyHex).toUint8Array());

// 3. Your Contract Details (From your Move.toml)
const CONTRACT_ADDRESS = "0xb9ea7b68123bb9acea1c54b58be4b6a70a6d4037fa40bb50644128cca28b1b1a";
const MODULE_NAME = "Registry";
const FUNCTION_NAME = "register_property";

async function anchorToBlockchain(propertyId, ownerAadhar, documentUrl = "N/A") {
    try {
        console.log(`🔗 Anchoring Property ${propertyId} to Smart Contract...`);

        // Create the transaction payload calling your MOVE function
        const payload = {
            type: "entry_function_payload",
            function: `${CONTRACT_ADDRESS}::${MODULE_NAME}::${FUNCTION_NAME}`,
            type_arguments: [],
            arguments: [
                propertyId,    // property_id: String
                ownerAadhar,   // owner_aadhar: String
                documentUrl    // document_url: String
            ],
        };

        // Generate, sign, and submit the transaction
        const txnRequest = await client.generateTransaction(adminAccount.address(), payload);
        const signedTxn = await client.signTransaction(adminAccount, txnRequest);
        const transactionRes = await client.submitTransaction(signedTxn);

        // Wait for the blockchain to confirm
        await client.waitForTransaction(transactionRes.hash);

        console.log(`✅ SUCCESS! Transaction Hash: ${transactionRes.hash}`);
        return transactionRes.hash;
        
    } catch (error) {
        console.error("❌ Blockchain Error:", error);
        return null;
    }
}

module.exports = { anchorToBlockchain };