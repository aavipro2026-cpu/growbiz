
import mongoose from "mongoose";

let connectionPromise;

// Define the contact schema
const contactSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80
  },

  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    maxlength: 254
  },

  subject: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },

  message: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

// Create model only once
const Contact =
  mongoose.models.Contact ||
  mongoose.model("Contact", contactSchema);

// Connect to MongoDB
async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MongoDB URI is missing");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(uri).catch((error) => {
      connectionPromise = undefined;
      throw error;
    });
  }

  await connectionPromise;

}

// REST API
export default async function handler(req, res) {

  // Allow only POST requests
  if (req.method !== "POST") {

    return res.status(405).json({
      success: false,
      message: "Method not allowed"
    });

  }

  try {

    const { name, email, subject, message } =
      req.body || {};

    // Validate required fields
    if (!name || !email || !subject || !message) {

      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });

    }

    // Check input lengths and email format
    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      name.trim().length > 80 ||
      email.trim().length > 254 ||
      subject.trim().length > 150 ||
      message.trim().length > 2000 ||
      !name.trim() ||
      !subject.trim() ||
      !message.trim() ||
      !validEmail
    ) {

      return res.status(400).json({
        success: false,
        message: "Please enter valid information"
      });

    }

    // Connect database
    await connectDB();

    // Save contact information
    const newContact = new Contact({
      name,
      email,
      subject,
      message
    });

    await newContact.save();

    return res.status(201).json({

      success: true,

      message: "Contact submitted successfully"

    });

  } catch (error) {

    console.error("Contact API Error:", error);

    return res.status(500).json({

      success: false,

      message: "Unable to submit your message. Please try again."

    });

  }

}
