const PAYMENT_RULES = {
    
    // ==========================
    // 1. GENERAL RULES
    // ==========================
    general: {
        currency: "USD",
        minDonation: 1,
        maxDonation: 10000,
        allowAnonymous: true,
        requireEmail: true,
        autoReceipt: true
    },

    // ==========================
    // 2. DONATION ALLOCATION RULES
    // ==========================
    allocation: {
        agriculture: 0.25,     // 25%
        orphans: 0.20,         // 20%
        environment: 0.20,     // 20%
        health: 0.20,          // 20%
        education: 0.15        // 15%
    },

    // ==========================
    // 3. PAYMENT PROVIDER RULES
    // ==========================
    providers: {
        airtel: {
            enabled: true,
            fee: 0.02,
            minAmount: 1
        },
        orange: {
            enabled: true,
            fee: 0.02,
            minAmount: 1
        },
        mpesa: {
            enabled: true,
            fee: 0.025,
            minAmount: 1
        },
        stripe: {
            enabled: true,
            fee: 0.029,
            fixedFee: 0.30
        }
    },

    // ==========================
    // 4. SECURITY RULES
    // ==========================
    security: {
        enableWebhookVerification: true,
        allowDuplicateTransactions: false,
        logAllTransactions: true,
        fraudDetection: true,
        ipWhitelist: []
    },

    // ==========================
    // 5. DONATION STATUS FLOW
    // ==========================
    statusFlow: [
        "PENDING",
        "PROCESSING",
        "SUCCESS",
        "FAILED",
        "REFUNDED"
    ],

    // ==========================
    // 6. RECEIPT RULES
    // ==========================
    receipts: {
        autoSendEmail: true,
        includeProjectBreakdown: true,
        includeTransactionId: true,
        includeTimestamp: true
    }
};

module.exports = PAYMENT_RULES;