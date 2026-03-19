module LandeedRegistry::Registry {
    use std::string::String;
    use aptos_framework::event;

    // This is the structure of the data we will lock onto the blockchain
    #[event]
    struct PropertyRegisteredEvent has drop, store {
        property_id: String,
        owner_aadhar: String,
        document_url: String,
    }

    // The function the Admin will trigger to approve and anchor the land
    public entry fun register_property(
        _admin: &signer, 
        property_id: String, 
        owner_aadhar: String,
        document_url: String
    ) {
        // This emits a permanent, immutable record to the Aptos ledger!
        event::emit(PropertyRegisteredEvent {
            property_id,
            owner_aadhar,
            document_url,
        });
    }
}