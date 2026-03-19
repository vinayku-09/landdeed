// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const twilio = require('twilio'); 
const { User, Property, OtpRecord } = require('./database');
const { anchorToBlockchain } = require('./blockchain');

const app = express();

app.use(cors());
app.use(express.json());

// Initialize Twilio Client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// --- AUTH ROUTES ---

app.get('/api/send-otp/:mobile', async (req, res) => {
    const { mobile } = req.params;
    
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60000); 
    
    try {
        await OtpRecord.upsert({
            mobile_no: mobile,
            otp: generatedOtp,
            expires_at: expiresAt
        });

        const formattedMobile = mobile.startsWith('+') ? mobile : `+91${mobile}`;

        await twilioClient.messages.create({
            body: `Your Landeed Verification Code is: ${generatedOtp}. It is valid for 10 minutes. Do not share this code.`,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: formattedMobile
        });

        console.log(`✅ Real SMS OTP sent successfully to ${formattedMobile}`);
        res.json({ status: "success", message: "OTP sent via SMS" });
    } catch (error) {
        console.error("Twilio SMS Error:", error);
        res.status(500).json({ detail: "Failed to send SMS. Check Twilio configuration." });
    }
});

app.post('/api/register', async (req, res) => {
    const { name, aadhar, mobile, password, otp } = req.body;

    try {
        const otpRecord = await OtpRecord.findOne({ where: { mobile_no: mobile } });
        
        if (!otpRecord || otpRecord.otp !== otp || new Date() > otpRecord.expires_at) {
            return res.status(400).json({ detail: "Invalid or expired OTP" });
        }

        const exists = await User.findOne({ where: { aadhar_no: aadhar } });
        if (exists) return res.status(400).json({ detail: "Aadhar already registered" });

        await User.create({
            full_name: name,
            aadhar_no: aadhar,
            mobile_no: mobile,
            hashed_password: password, 
            is_admin: false
        });

        await OtpRecord.destroy({ where: { mobile_no: mobile } });
        res.json({ status: "success", message: "Registration complete!" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.post('/api/login', async (req, res) => {
    const { aadhar, password } = req.body;

    if (aadhar === "ADMIN123" && password === "Admin@2026") {
        return res.json({
            id: 9999,
            name: "Chief Land Officer",
            is_admin: true,
            aadhar: "ADMIN123"
        });
    }

    try {
        const user = await User.findOne({ where: { aadhar_no: aadhar } });
        if (!user || user.hashed_password !== password) {
            return res.status(401).json({ detail: "Invalid credentials" });
        }
        res.json({ id: user.id, name: user.full_name, is_admin: user.is_admin, aadhar: user.aadhar_no });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

// --- PROPERTY ROUTES ---

app.post('/api/property/claim', async (req, res) => {
    // 🟢 NEW: Added document_url to the destructured body
    const { property_number, user_id, document_url } = req.body;
    try {
        const exists = await Property.findOne({ where: { property_number } });
        if (exists) return res.status(400).json({ detail: "Property already registered" });

        // 🟢 NEW: Save the document_url to the database
        await Property.create({ 
            property_number, 
            owner_id: user_id, 
            status: "PENDING", 
            is_for_sale: false,
            document_url: document_url 
        });
        res.json({ status: "success", message: "Claim submitted" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

// 🟢 NEW ROUTE: Fetch properties for a specific user's "My Properties" tab 🟢
app.get('/api/property/my-properties/:user_id', async (req, res) => {
    try {
        const properties = await Property.findAll({
            where: { owner_id: req.params.user_id }
        });
        res.json(properties);
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.get('/api/property/market', async (req, res) => {
    try {
        const marketItems = await Property.findAll({
            where: { is_for_sale: true, status: 'APPROVED' },
            include: [{ model: User, as: 'owner' }]
        });
        const formattedMarket = marketItems.map(p => ({
            id: p.id, property_number: p.property_number, owner_name: p.owner.full_name, price: p.price, tx_hash: p.tx_hash
        }));
        res.json(formattedMarket);
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.post('/api/property/sell/:prop_id', async (req, res) => {
    const { prop_id } = req.params;
    const { price, user_id } = req.body;
    try {
        const prop = await Property.findOne({ where: { id: prop_id, owner_id: user_id } });
        if (!prop) return res.status(404).json({ detail: "Not found or unauthorized" });
        if (prop.status !== "APPROVED") return res.status(400).json({ detail: "Not approved yet" });

        prop.is_for_sale = true;
        prop.price = price;
        await prop.save();
        res.json({ status: "success", message: "Listed for sale!" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.post('/api/property/buy/:prop_id', async (req, res) => {
    const { prop_id } = req.params;
    const { buyer_id } = req.body;

    try {
        const prop = await Property.findByPk(prop_id);
        if (!prop || !prop.is_for_sale) return res.status(400).json({ detail: "Property not available" });
        if (prop.owner_id === buyer_id) return res.status(400).json({ detail: "You already own this property" });

        prop.buyer_id = buyer_id;
        prop.status = "TRANSFER_PENDING"; 
        await prop.save();

        res.json({ status: "success", message: "Purchase request sent to Land Officer!" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

// --- ADMIN ROUTES ---

app.get('/api/admin/pending', async (req, res) => {
    try {
        const pending = await Property.findAll({
            where: { status: "PENDING" },
            include: [{ model: User, as: 'owner' }]
        });
        const formattedPending = pending.map(p => ({
            id: p.id, 
            property_number: p.property_number, 
            owner_name: p.owner.full_name, 
            aadhar: p.owner.aadhar_no,
            document_url: p.document_url // 🟢 NEW: Send document link to Admin table
        }));
        res.json(formattedPending);
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.get('/api/admin/transfers', async (req, res) => {
    try {
        const transfers = await Property.findAll({
            where: { status: "TRANSFER_PENDING" },
            include: [{ model: User, as: 'owner' }, { model: User, as: 'buyer' }]
        });

        const formatted = transfers.map(p => ({
            id: p.id,
            property_number: p.property_number,
            current_owner: p.owner.full_name,
            buyer_name: p.buyer.full_name,
            buyer_aadhar: p.buyer.aadhar_no,
            price: p.price
        }));

        res.json(formatted);
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.post('/api/admin/approve/:prop_id', async (req, res) => {
    const { prop_id } = req.params;
    try {
        const prop = await Property.findOne({ where: { id: prop_id }, include: [{ model: User, as: 'owner' }] });
        if (!prop) return res.status(404).json({ detail: "Property not found" });

        const txHash = await anchorToBlockchain(prop.property_number, prop.owner.aadhar_no);
        if (txHash) {
            prop.status = "APPROVED";
            prop.tx_hash = txHash;
            await prop.save();
            return res.json({ status: "SUCCESS", blockchain_record: txHash });
        }
        res.status(500).json({ detail: "Blockchain connection failed" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

app.post('/api/admin/approve-transfer/:prop_id', async (req, res) => {
    try {
        const prop = await Property.findOne({ 
            where: { id: req.params.prop_id },
            include: [{ model: User, as: 'buyer' }]
        });

        if (!prop || prop.status !== "TRANSFER_PENDING") {
            return res.status(400).json({ detail: "Invalid transfer request" });
        }

        const txHash = await anchorToBlockchain(prop.property_number, prop.buyer.aadhar_no);

        if (txHash) {
            prop.owner_id = prop.buyer_id; 
            prop.buyer_id = null;          
            prop.is_for_sale = false;      
            prop.price = null;
            prop.status = "APPROVED";      
            prop.tx_hash = txHash;         
            await prop.save();
            
            return res.json({ status: "SUCCESS", blockchain_record: txHash });
        }
        res.status(500).json({ detail: "Blockchain connection failed" });
    } catch (error) {
        res.status(500).json({ detail: "Server error" });
    }
});

// VERCEL EXPORT
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => console.log(`Local Server running on http://localhost:${PORT}`));
} 
module.exports = app;