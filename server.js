// server.js - Mock Backend Server for UGC Studio (Safaricom Daraja B2C Simulation)
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ==========================================
// MOCK SAFARICOM DARAJA B2C API ENDPOINTS
// ==========================================

/**
 * POST /api/mpesa/b2c/payout
 * Simulates POST https://sandbox.safaricom.co.ke/mpesa/b2c/v1/paymentrequest
 */
app.post('/api/mpesa/b2c/payout', (req, res) => {
  const { Amount, PartyB, Remarks } = req.body;

  // Phone normalisation & validation
  // Phone format must be 2547XXXXXXXX or 2541XXXXXXXX
  const phoneRegex = /^254(7|1)[0-9]{8}$/;

  if (!PartyB || !phoneRegex.test(PartyB)) {
    return res.status(400).json({
      errorCode: "400.002.02",
      errorMessage: "Invalid PartyB format. Phone must be normalized to 254XXXXXXXXX."
    });
  }

  if (!Amount || isNaN(Amount) || Amount < 500) {
    return res.status(400).json({
      errorCode: "400.002.05",
      errorMessage: "Invalid Amount. Minimum payout is KES 500."
    });
  }

  // Generate mock conversation IDs matching Safaricom structure
  const conversationId = "AG_" + new Date().toISOString().replace(/[^0-9]/g, "").substring(0, 14) + "_" + Math.random().toString(36).substring(2, 10);
  const originatorConversationId = Math.floor(100000 + Math.random() * 900000) + "-" + Math.floor(1000 + Math.random() * 9000) + "-2";

  console.log(`[M-Pesa Simulator] Initiated B2C payment of KES ${Amount} to +${PartyB}. Remarks: ${Remarks}`);
  console.log(`[M-Pesa Simulator] Generated ConversationID: ${conversationId}`);

  // Respond with success request acknowledgment (Daraja Sync Response)
  res.status(200).json({
    ConversationID: conversationId,
    OriginatorConversationID: originatorConversationId,
    ResponseCode: "0",
    ResponseDescription: "Accept the service request successfully."
  });

  // Simulate Safaricom Async Callback Webhook Result after 2 seconds
  setTimeout(() => {
    console.log(`[M-Pesa Simulator] Callback webhook dispatched to B2C_RESULT_URL for ConversationID: ${conversationId}`);
    // In a production server, you would POST to MPESA_B2C_RESULT_URL with transaction success details:
    // ResultCode: 0 (Success), TransactionID: e.g. SGX812H9SA
  }, 2000);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "healthy", service: "Bolvei Studio Mock API Server" });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`  UGC Studio Mock Backend Server running on port ${PORT}`);
  console.log(`  Safaricom Daraja B2C Simulator Active:`);
  console.log(`  -> POST http://localhost:${PORT}/api/mpesa/b2c/payout`);
  console.log(`=======================================================`);
});
