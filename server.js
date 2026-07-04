const admin = require("firebase-admin");

// PATH YA SERVICE ACCOUNT FILE YAKO
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 💳 AIRTEL MONEY PAYMENT REQUEST
app.post("/pay", async (req, res) => {

    const { phone, amount } = req.body;

    try {
        const response = await axios.post(
            "https://openapi.airtel.africa/merchant/v1/payments/",
            {
                reference: "ANDESAPS-" + Date.now(),
                subscriber: {
                    country: "CD",
                    currency: "USD",
                    msisdn: phone
                },
                transaction: {
                    amount: amount,
                    country: "CD",
                    currency: "USD",
                    id: "TX-" + Date.now()
                }
            },
            {
                headers: {
                    "Authorization": "Bearer YOUR_ACCESS_TOKEN",
                    "Content-Type": "application/json"
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        res.status(500).json(error.response?.data || error.message);
    }
});

// 🔔 WEBHOOK (PAYMENT CONFIRMATION)
app.post("/webhook", (req, res) => {

    const payment = req.body;

    console.log("Payment update:", payment);

    // HAPA NDIPO UTASAVE KWENYE DATABASE (Firebase au DB nyingine)

    res.sendStatus(200);
});

// 🚀 START SERVER
app.listen(3000, () => {
    console.log("ANDESAPS-MAC Server running on port 3000");
});
app.post("/webhook", (req, res) => {

    const paymentData = req.body;

    console.log("PAYMENT UPDATE RECEIVED:", paymentData);

    // HAPA NDIPO UNAWEZA:
    // ✔️ ku-update Firebase
    // ✔️ kuweka status = PAID
    // ✔️ kuhifadhi transaction

    res.sendStatus(200);
});
const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());
app.get("/test-firebase", async (req, res) => {

    try {

        await db.collection("test").add({
            message: "Firebase connected successfully",
            date: new Date()
        });

        res.send("Firebase is working!");

    } catch (error) {

        console.error(error);

        res.status(500).send("Firebase connection failed.");

    }

});const { db } = require("./config/firebase");
app.post("/pay", async (req, res) => {

    const { phone, amount } = req.body;

    const response = await axios.post(
        "https://openapi.airtel.africa/merchant/v1/payments/",
        {
            reference: "ANDESAPS-" + Date.now(),
            subscriber: {
                country: "CD",
                currency: "USD",
                msisdn: phone
            },
            transaction: {
                amount: amount,
                country: "CD",
                currency: "USD",
                id: "TX-" + Date.now()
            }
        },
        {
            headers: {
                Authorization: "Bearer YOUR_REAL_ACCESS_TOKEN",
                "Content-Type": "application/json"
            }
        }
    );

    res.json(response.data);
});
app.post("/webhook", (req, res) => {

    const payment = req.body;
await db.collection("payments").doc(payment.id).update({
    status: "PAID"
});
    console.log("REAL PAYMENT RECEIVED:", payment);

    // TODO:
    // update Firebase:
    // status = "PAID"

    res.sendStatus(200);
});
const axios = require("axios");

async function sendWhatsAppNotification(name, amount){

    const message = `💰 New Donation Received\n\nName: ${name}\nAmount: ${amount} USD\n\nANDESAPS-MAC NGO`;

    await axios.post("https://api.twilio.com/whatsapp/send", {
        to: "whatsapp:+243YOURNUMBER",
        message: message
    });

}app.post("/webhook", async (req, res) => {

    const payment = req.body;

    console.log("PAYMENT RECEIVED:", payment);

    await db.collection("donations").add({
        name: payment.name,
        amount: payment.amount,
        status: "PAID",
        date: new Date()
    });

    // 🔔 NOTIFICATIONS
    await sendWhatsAppNotification(payment.name, payment.amount);
    await sendEmail(payment.name, payment.amount);
    await sendPush();
    generateReceipt(payment.name, payment.amount);

    res.sendStatus(200);
});
const axios = require("axios");

async function sendWhatsAppNotification(name, amount){

    const message = `💰 New Donation Received\n\nName: ${name}\nAmount: ${amount} USD\n\nANDESAPS-MAC NGO`;

    await axios.post("https://api.twilio.com/whatsapp/send", {
        to: "whatsapp:+243 975143108",
        message: message
    });

}
const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.post("/whatsapp", (req, res) => {

    let msg = req.body.Body.toLowerCase();

    let reply = "";

    if(msg.includes("donate")){
        reply = "💰 To donate: Airtel +243 975 143 108";
    }
    else if(msg.includes("join")){
        reply = "👥 Welcome to ANDESAPS-MAC NGO. Send your name to join.";
    }
    else{
        reply = "🏛 ANDESAPS-MAC: Ask donate, join, or info.";
    }

    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(reply);

    res.writeHead(200, {'Content-Type': 'text/xml'});
    res.end(twiml.toString());
});
app.listen(3000, () => console.log("WhatsApp Bot running"));
app.post("/track", (req, res) => {
    console.log("PAGE:", req.body.page);
    res.sendStatus(200);
});
app.post("/whatsapp", (req, res) => {
   // AUTO REPLY LOGIC HAPA
});
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Firebase (tutaiweka config baadaye)
const admin = require("firebase-admin");

// Initialize app
const app = express();

app.use(cors());
app.use(bodyParser.json());

// ===============================
// FIREBASE INIT (placeholder)
// ===============================
/*
const serviceAccount = require("./config/firebase.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();
*/

// ===============================
// HOME ROUTE
// ===============================
app.get("/", (req, res) => {
  res.send("ANDESAPS-MAC Donation API is running...");
});
const paymentRoutes = require("./routes/paymentRoutes");

// ==============================
// USE PAYMENT ROUTES
// ==============================
app.use("/api/payments", paymentRoutes);
// ===============================
// CREATE DONATION REQUEST
// ===============================
app.post("/api/donations/create", async (req, res) => {
  try {
    const { name, email, amount, project, phone } = req.body;

    if (!name || !email || !amount) {
      return res.status(400).json({
        message: "Missing required fields"
      });
    }

    const donation = {
      name,
      email,
      amount,
      project,
      phone,
      status: "PENDING",
      createdAt: new Date().toISOString()
    };

    // Firebase save (later activation)
    /*
    const doc = await db.collection("donations").add(donation);
    */

    console.log("NEW DONATION:", donation);

    res.status(200).json({
      message: "Donation created successfully",
      data: donation
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// ===============================
// PAYMENT WEBHOOK (Airtel / M-Pesa / Stripe)
// ===============================
app.post("/api/payments/webhook", async (req, res) => {
  try {
    const payload = req.body;

    console.log("WEBHOOK RECEIVED:", payload);

    // Ici tu vas vérifier payment status
    // update donation in database

    res.status(200).json({
      message: "Webhook received"
    });

  } catch (error) {
    res.status(500).json({ message: "Webhook error" });
  }
});

// ===============================
// GET DONATION STATUS
// ===============================
app.get("/api/donations/status/:id", async (req, res) => {
  const id = req.params.id;
app.get("/test-firebase", async (req, res) => {

    try {

        await db.collection("test").add({
            message: "Firebase connected successfully",
            date: new Date()
        });

        res.send("Firebase is working!");

    } catch (error) {

        console.error(error);

        res.status(500).send("Firebase connection failed.");

    }

});
  res.json({
    donationId: id,
    status: "PENDING"
  });
});

// ===============================
// START SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/auth");
app.use("/api/auth", authRoutes);
app.post("/api/webhook/payment", async (req, res) => {

    const event = req.body;

    console.log("PAYMENT WEBHOOK:", event);

    // VERIFY PAYMENT STATUS
    // UPDATE FIREBASE

    /*
    await db.collection("donations")
      .doc(event.reference)
      .update({
          status: "SUCCESS"
      });
    */

    res.json({ received: true });
});