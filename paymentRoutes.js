const express = require("express");
const router = express.Router();

const paymentService = require("../services/paymentService");
const PAYMENT_RULES = require("../config/paymentRules");

// ==============================
// 1. CREATE DONATION
// ==============================
router.post("/donate", async (req, res) => {
    try {

        const { name, email, phone, amount, project, method } = req.body;

        if (!name || !email || !amount) {
            return res.status(400).json({
                message: "Champs obligatoires manquants"
            });
        }

        if (amount < PAYMENT_RULES.general.minDonation) {
            return res.status(400).json({
                message: "Montant trop faible"
            });
        }

        const reference = paymentService.generateReference();

        let paymentResult;

        // ==========================
        // 2. CHOOSE PAYMENT METHOD
        // ==========================
        switch(method){

            case "airtel":
                paymentResult = await paymentService.airtelMoneyPayment({
                    phone,
                    amount,
                    reference
                });
                break;

            case "orange":
                paymentResult = await paymentService.orangeMoneyPayment({
                    phone,
                    amount,
                    reference
                });
                break;

            case "mpesa":
                paymentResult = await paymentService.mpesaPayment({
                    phone,
                    amount,
                    reference
                });
                break;

            case "card":
                paymentResult = await paymentService.cardPayment({
                    email,
                    amount,
                    reference
                });
                break;

            default:
                return res.status(400).json({
                    message: "Méthode de paiement invalide"
                });
        }

        res.status(200).json({
            success: true,
            reference,
            payment: paymentResult
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erreur serveur"
        });
    }
});


// ==============================
// 3. PAYMENT WEBHOOK
// ==============================
router.post("/webhook", (req, res) => {
    try {

        const data = req.body;

        const result = paymentService.handleWebhook(data);

        console.log("WEBHOOK OK:", result);

        res.status(200).json({
            success: true,
            message: "Webhook reçu"
        });

    } catch (error) {
        res.status(500).json({
            message: "Webhook error"
        });
    }
});


// ==============================
// 4. CHECK STATUS
// ==============================
router.get("/status/:reference", (req, res) => {

    const reference = req.params.reference;

    res.json({
        reference,
        status: "PENDING",
        message: "Payment status check endpoint"
    });

});

module.exports = router;
const express = require("express");
const router = express.Router();

const paymentService = require("../services/paymentService");
const PAYMENT_RULES = require("../config/paymentRules");
const { db } = require("../config/firebase");

// ==============================
// 1. INITIATE DONATION
// ==============================
router.post("/donate", async (req, res) => {

    try {

        const { name, email, phone, amount, project, method } = req.body;

        const reference = paymentService.generateReference();

        // Save INITIAL donation in Firebase
        const donationRef = await db.collection("donations").add({
            name,
            email,
            phone,
            amount,
            project,
            method,
            reference,
            status: "PENDING",
            createdAt: new Date()
        });

        let paymentResponse;

        // ==========================
        // 2. PAYMENT GATEWAY ROUTING
        // ==========================
        if (method === "stripe") {

            paymentResponse = await paymentService.createStripePayment({
                amount,
                email,
                reference
            });

        } else if (method === "airtel") {

            paymentResponse = await paymentService.airtelMoneyReal({
                phone,
                amount,
                reference
            });

        } else if (method === "orange") {

            paymentResponse = await paymentService.orangeMoneyReal({
                phone,
                amount,
                reference
            });

        } else {

            return res.status(400).json({
                message: "Invalid payment method"
            });
        }

        res.json({
            success: true,
            reference,
            payment: paymentResponse,
            donationId: donationRef.id
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Donation error"
        });
    }
});


// ==============================
// 3. WEBHOOK (PAYMENT CONFIRMATION)
// ==============================
router.post("/webhook", async (req, res) => {

    try {

        const data = req.body;

        console.log("WEBHOOK RECEIVED:", data);

        const reference = data.reference;

        // UPDATE FIREBASE STATUS
        const snapshot = await db.collection("donations")
            .where("reference", "==", reference)
            .get();

        snapshot.forEach(doc => {
            doc.ref.update({
                status: "SUCCESS",
                paidAt: new Date()
            });
        });

        res.json({ success: true });

    } catch (error) {
        res.status(500).json({ message: "Webhook error" });
    }
});


// ==============================
// 4. GET DONATION STATUS
// ==============================
router.get("/status/:reference", async (req, res) => {

    const reference = req.params.reference;

    const snapshot = await db.collection("donations")
        .where("reference", "==", reference)
        .get();

    let donation = null;

    snapshot.forEach(doc => {
        donation = doc.data();
    });

    res.json({
        reference,
        donation
    });
});

module.exports = router;
const express = require("express");
const router = express.Router();

const paymentService = require("../services/paymentService");

// ==============================
// 1. INITIATE DONATION
// ==============================
router.post("/donate", async (req, res) => {

    try {

        const { name, email, phone, amount, method } = req.body;

        // Generate reference
        const reference = paymentService.generateReference();

        let paymentResponse;

        // ==========================
        // SELECT PAYMENT METHOD
        // ==========================
        if (method === "stripe") {

            paymentResponse = await paymentService.createStripePayment({
                amount,
                email,
                reference
            });

        } 
        else if (method === "airtel") {

            paymentResponse = await paymentService.airtelMoneyPayment({
                phone,
                amount,
                reference
            });

        } 
        else if (method === "orange") {

            paymentResponse = await paymentService.orangeMoneyPayment({
                phone,
                amount,
                reference
            });

        } 
        else if (method === "mpesa") {

            paymentResponse = await paymentService.mpesaPayment({
                phone,
                amount,
                reference
            });

        } 
        else {
            return res.status(400).json({
                message: "Invalid payment method"
            });
        }

        // RESPONSE BACK TO FRONTEND
        res.json({
            success: true,
            reference,
            payment: paymentResponse
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Payment error"
        });
    }
});

module.exports = router;