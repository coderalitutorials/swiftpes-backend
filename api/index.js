





// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import nodemailer from "nodemailer";

// dotenv.config();

// const app = express();

// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173",
//       "https://swiftpes-frontend.vercel.app",
//       "https://pestcontrolworcester.uk",
//       "https://www.pestcontrolworcester.uk",
//     ],
//     credentials: true,
//   })
// );

// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("SwiftPes Protection Matrix Backend Server is operational.");
// });

// // SWIFTPES PREMIUM MATRIX BRANDING COLORS
// const BRAND_NAME = "SwiftPes Services";
// const SWIFT_PURPLE = "#552365"; // Primary brand accent
// const SWIFT_AMBER = "#A36646";  // Tech amber accents
// const SWIFT_DARK_BG = "#0b050f"; // Ultra dark base 
// const SWIFT_CONTAINER = "#130a1c"; // Glassmorphic card fill
// const SWIFT_TEXT_MUTED = "#94a3b8"; // Slate muted text

// // 1. MAIN MATRIX CONTACT FORM LEADS
// app.post("/api/contact", async (req, res) => {
//   try {
//     const { name, email, phone, postcode, service, message } = req.body;

//     if (!name || !phone || !postcode || !message || !email) {
//       return res.status(400).json({
//         success: false,
//         message: "Crucial matrix parameters missing: Name, email, phone, postcode, and message are required.",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME} System" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       replyTo: email,
//       subject: `[🚨 SWIFTPES TARGET INTERCEPT] New Job Request: ${service || "General Core Breach"}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>SwiftPes Operational Threat Intercept</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${SWIFT_DARK_BG}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:540px; margin:0 auto; background-color:${SWIFT_CONTAINER}; border-radius:20px; overflow:hidden; box-shadow:0 20px 40px rgba(85,35,101,0.2); border:1px solid rgba(163,102,70,0.15);">
            
//             <div style="background:linear-gradient(135deg, #130a1c 0%, ${SWIFT_DARK_BG} 100%); padding:36px 24px; text-align:center; border-bottom:2px solid ${SWIFT_AMBER};">
//               <div style="font-size:32px; margin-bottom:12px; filter: drop-shadow(0 0 10px ${SWIFT_PURPLE});">⚡</div>
//               <h1 style="margin:0; font-size:22px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:0.05em; line-height:1.3;">
//                 THREAT DETECTED<br/>
//                 <span style="color:${SWIFT_AMBER};">RESPONSE INITIALIZED</span>
//               </h1>
//               <p style="margin:10px 0 0; color:${SWIFT_PURPLE}; font-size:11px; font-weight:700; font-family:monospace; text-transform:uppercase; letter-spacing:0.15em;">
//                 SWIFTPES // DISPATCH MATRIX
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#cbd5e1;">
//               <p style="margin:0 0 8px; font-size:14px; font-weight:700; color:#ffffff; font-family:monospace;">
//                 > INTERCEPTING INBOUND DATA...
//               </p>
//               <p style="margin:0 0 25px; font-size:13px; color:${SWIFT_TEXT_MUTED}; line-height:1.6;">
//                 A new specialized pest configuration layer request has been successfully dispatched from the London Core interface. Review metrics below:
//               </p>

//               ${[
//                 ["OPERATIONAL IDENTITY", name, "#ffffff"],
//                 ["COMMUNICATION ROUTE", `<a href="mailto:${email}" style="color:${SWIFT_AMBER}; text-decoration:none; font-weight:bold;">${email}</a>`, SWIFT_AMBER],
//                 ["TARGET POSTCODE", postcode, "#ffffff"],
//                 ["SECURE TELEPHONE", `<a href="tel:${phone}" style="color:#ffffff; text-decoration:none;">${phone}</a>`, "#ffffff"],
//                 ["SERVICE CONFIGURATION", service || "Unassigned Threat Vector", SWIFT_PURPLE],
//               ]
//                 .map(
//                   ([label, value, color]) => `
//                     <div style="background-color:rgba(11,5,15,0.6); padding:14px 18px; margin-bottom:10px; border-radius:10px; border:1px solid rgba(255,255,255,0.03);">
//                       <table style="width:100%; border-collapse:collapse; font-family:monospace;">
//                         <tr>
//                           <td style="color:${SWIFT_TEXT_MUTED}; font-size:11px; font-weight:600; text-transform:uppercase; tracking:0.05em; width:40%;">${label}</td>
//                           <td style="color:${color}; font-size:12px; font-weight:700; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <div style="margin-top:24px;">
//                 <h4 style="margin:0 0 10px; font-size:10px; font-weight:800; color:${SWIFT_AMBER}; text-transform:uppercase; letter-spacing:0.1em; font-family:monospace;">
//                   // SUB-SURFACE LOG DETAILS
//                 </h4>
//                 <div style="background-color:rgba(11,5,15,0.8); border:1px solid rgba(85,35,101,0.2); border-radius:12px; padding:18px; font-size:13px; line-height:1.7; color:#e2e8f0; font-style:italic;">
//                   "${message}"
//                 </div>
//               </div>

//               <p style="margin:30px 0 0; font-size:11px; color:${SWIFT_TEXT_MUTED}; text-align:center; font-family:monospace;">
//                 Execute emergency truck deployment grid operations immediately.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:#0b050f; text-align:center; border-top:1px solid rgba(255,255,255,0.04);">
//               <p style="margin:0; font-size:10px; color:${SWIFT_TEXT_MUTED}; font-family:monospace; letter-spacing:0.02em;">
//                 AUTOMATED SECURE TRACKING // STATUS: ACTIVE [LONDON_GRID]
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "SwiftPes operational lead logged successfully.",
//     });
//   } catch (error) {
//     console.error("SwiftPes Matrix Transmission Failure:", error);
//     res.status(500).json({
//       success: false,
//       message: "Lead transmission packet loss encountered.",
//     });
//   }
// });

// // 2. QUICK TELEMETRY CALLBACK ROUTE
// app.post("/api/callback", async (req, res) => {
//   try {
//     const { name, postcode, phone } = req.body;

//     if (!name || !postcode || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Essential fields missing. Telemetry callback require name, postcode, and phone.",
//       });
//     }

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${BRAND_NAME} System" <${process.env.EMAIL_USER}>`,
//       to: process.env.RECEIVER_EMAIL,
//       subject: `[📞 SWIFTPES RAPID DEPLOY] Call Back Request from ${name}`,
//       html: `
//         <!DOCTYPE html>
//         <html lang="en">
//         <head>
//           <meta charset="utf-8" />
//           <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//           <title>Rapid Callback Deployment</title>
//         </head>

//         <body style="margin:0; padding:40px 10px; background-color:${SWIFT_DARK_BG}; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
//           <div style="max-width:540px; margin:0 auto; background-color:${SWIFT_CONTAINER}; border-radius:20px; overflow:hidden; box-shadow:0 20px 40px rgba(85,35,101,0.2); border:1px solid rgba(163,102,70,0.15);">
            
//             <div style="background:linear-gradient(135deg, #130a1c 0%, ${SWIFT_DARK_BG} 100%); padding:36px 24px; text-align:center; border-bottom:2px solid ${SWIFT_AMBER};">
//               <div style="font-size:32px; margin-bottom:12px; filter: drop-shadow(0 0 10px ${SWIFT_AMBER});">📞</div>
//               <h1 style="margin:0; font-size:22px; font-weight:900; color:#ffffff; text-transform:uppercase; letter-spacing:0.05em; line-height:1.3;">
//                 RAPID RESPONSE<br/>
//                 <span style="color:${SWIFT_PURPLE};">CALLBACK REQUEST</span>
//               </h1>
//               <p style="margin:10px 0 0; color:${SWIFT_AMBER}; font-size:11px; font-weight:700; font-family:monospace; text-transform:uppercase; letter-spacing:0.15em;">
//                 SWIFTPES // TELEMETRY LINK
//               </p>
//             </div>

//             <div style="padding:30px 25px; color:#cbd5e1;">
//               <p style="margin:0 0 8px; font-size:14px; font-weight:700; color:#ffffff; font-family:monospace;">
//                 > INITIALIZING TELEPHONY LINK...
//               </p>
//               <p style="margin:0 0 25px; font-size:13px; color:${SWIFT_TEXT_MUTED}; line-height:1.6;">
//                 A user has initiated an urgent live-status tech-expert call sequence. Establish voice protocols immediately:
//               </p>

//               ${[
//                 ["OPERATIONAL IDENTITY", name],
//                 ["TARGET ZONE POSTCODE", postcode],
//                 ["TELEPHONY LINK", `<a href="tel:${phone}" style="color:${SWIFT_AMBER}; text-decoration:none; font-weight:bold;">${phone}</a>`],
//               ]
//                 .map(
//                   ([label, value]) => `
//                     <div style="background-color:rgba(11,5,15,0.6); padding:14px 18px; margin-bottom:10px; border-radius:10px; border:1px solid rgba(255,255,255,0.03);">
//                       <table style="width:100%; border-collapse:collapse; font-family:monospace;">
//                         <tr>
//                           <td style="color:${SWIFT_TEXT_MUTED}; font-size:11px; font-weight:600; text-transform:uppercase; width:45%;">${label}</td>
//                           <td style="color:#ffffff; font-size:12px; font-weight:700; text-align:right; word-break:break-word;">${value}</td>
//                         </tr>
//                       </table>
//                     </div>
//                   `
//                 )
//                 .join("")}

//               <p style="margin:30px 0 0; font-size:11px; color:${SWIFT_TEXT_MUTED}; text-align:center; font-family:monospace;">
//                 Launch voice line operation verification immediately.
//               </p>
//             </div>

//             <div style="padding:18px; background-color:#0b050f; text-align:center; border-top:1px solid rgba(255,255,255,0.04);">
//               <p style="margin:0; font-size:10px; color:${SWIFT_TEXT_MUTED}; font-family:monospace;">
//                 AUTOMATED ROUTING VECTOR // SECURITY STATUS: CERTIFIED
//               </p>
//             </div>
//           </div>
//         </body>
//         </html>
//       `,
//     });

//     res.status(200).json({
//       success: true,
//       message: "SwiftPes callback deployment ticket generated.",
//     });
//   } catch (error) {
//     console.error("SwiftPes Callback Transmission Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Telemetry sync failed.",
//     });
//   }
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`SwiftPes Protection Matrix Server running on port ${PORT}`);
// });

// export default app;





















import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://swiftpes-frontend.vercel.app",
      "https://pestcontrolworcester.uk",
      "https://www.pestcontrolworcester.uk",
    ],
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("SwiftPes Backend Server is operational.");
});

// BRANDING COLORS (Keeping your design)
const BRAND_NAME = "SwiftPes Services";
const SWIFT_PURPLE = "#552365"; 
const SWIFT_AMBER = "#A36646";  
const SWIFT_DARK_BG = "#0b050f"; 
const SWIFT_CONTAINER = "#130a1c"; 
const SWIFT_TEXT_MUTED = "#94a3b8"; 

// 1. CONTACT FORM LEADS
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, phone, postcode, service, message } = req.body;

    if (!name || !phone || !postcode || !message || !email) {
      return res.status(400).json({ success: false, message: "Missing required fields." });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,
      subject: `New Service Request: ${service || "General Inquiry"}`,
      html: `
        <div style="margin:0; padding:40px 10px; background-color:${SWIFT_DARK_BG}; font-family:sans-serif;">
          <div style="max-width:540px; margin:0 auto; background-color:${SWIFT_CONTAINER}; border-radius:20px; overflow:hidden; border:1px solid ${SWIFT_AMBER};">
            <div style="background:linear-gradient(135deg, #130a1c 0%, ${SWIFT_DARK_BG} 100%); padding:36px 24px; text-align:center; border-bottom:2px solid ${SWIFT_AMBER};">
              <h1 style="margin:0; color:#ffffff; text-transform:uppercase;">New Service Inquiry</h1>
              <p style="color:${SWIFT_PURPLE}; font-weight:bold;">SWIFTPES CUSTOMER REQUEST</p>
            </div>
            <div style="padding:30px 25px; color:#cbd5e1;">
              <p style="margin-bottom:20px;">A new customer has requested a service. Details below:</p>
              ${[
                ["NAME", name],
                ["EMAIL", email],
                ["PHONE", phone],
                ["POSTCODE", postcode],
                ["SERVICE", service || "Not Specified"],
              ].map(([label, value]) => `
                <div style="background-color:rgba(255,255,255,0.05); padding:10px; margin-bottom:10px; border-radius:5px;">
                  <strong style="color:${SWIFT_AMBER};">${label}:</strong> <span style="color:#ffffff;">${value}</span>
                </div>
              `).join("")}
              <div style="margin-top:20px;">
                <p style="color:${SWIFT_AMBER}; font-weight:bold;">CUSTOMER MESSAGE:</p>
                <div style="background-color:rgba(0,0,0,0.3); padding:15px; border-radius:10px; color:#e2e8f0; font-style:italic;">
                  "${message}"
                </div>
              </div>
            </div>
          </div>
        </div>
      `,
    });

    res.status(200).json({ success: true, message: "Request received." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// 2. CALLBACK ROUTE
app.post("/api/callback", async (req, res) => {
  try {
    const { name, postcode, phone } = req.body;
    
    await nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
    }).sendMail({
      from: `"${BRAND_NAME}" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `Callback Request from ${name}`,
      html: `
        <div style="padding:40px; background-color:${SWIFT_DARK_BG}; color:#ffffff; font-family:sans-serif;">
          <h2 style="color:${SWIFT_AMBER};">Callback Requested</h2>
          <p>Please call the customer back as soon as possible:</p>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Postcode:</strong> ${postcode}</p>
          <p><strong>Phone:</strong> ${phone}</p>
        </div>
      `,
    });

    res.status(200).json({ success: true, message: "Callback request sent." });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error." });
  }
});

const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on ${PORT}`));

export default app;