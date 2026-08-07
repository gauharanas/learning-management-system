// server/controllers/CoursePurchase.controller.js
import Razorpay from "razorpay";
import crypto from "crypto";
import {Course} from "../models/Course.model.js";
import {CoursePurchase} from "../models/coursePurchase.model.js";
import {User} from "../models/User.model.js";
import {Lecture} from "../models/Lecture.model.js";

// Initialize Razorpay with environment variables
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_ID_KEY,       // matches your .env
  key_secret: process.env.RAZORPAY_SECRET_KEY
});

// Create Razorpay checkout session
export const createCheckoutSession = async (req, res) => {
  try {
    const userId = req.id; // from isAuthenticated middleware
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "courseId is required" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found!" });
    }

    const newPurchase = new CoursePurchase({
      courseId,
      userId,
      amount: course.coursePrice,
      status: "pending",
    });

    const razorpayOrder = await razorpay.orders.create({
      amount: course.coursePrice * 100, // in paise
      currency: "INR",
      receipt: `receipt_${newPurchase._id}`,
      notes: { courseId, userId },
    });

    newPurchase.paymentId = razorpayOrder.id;
    await newPurchase.save();

    return res.status(200).json({
      message: "Checkout session created successfully",
      razorpayOrderId: razorpayOrder.id,
      order: razorpayOrder,
      purchase: newPurchase,
    });
  } catch (error) {
    console.error("Error in createCheckoutSession:", error);
    return res.status(500).json({
      message: "Failed to create checkout session",
      error: error.message,
    });
  }
};

// Razorpay Webhook
export const razorpayWebhook = async (req, res) => {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const body = JSON.stringify(req.body);

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  const receivedSignature = req.headers["x-razorpay-signature"];

  if (expectedSignature !== receivedSignature) {
    return res.status(400).json({ success: false, message: "Invalid signature" });
  }

  const payload = req.body;

  if (payload.event === "payment.captured") {
    const payment = payload.payload.payment.entity;
    const razorpayOrderId = payment.order_id;

    try {
      const purchase = await CoursePurchase.findOne({ paymentId: razorpayOrderId }).populate("courseId");

      if (!purchase) return res.status(404).json({ message: "Purchase not found" });

      purchase.status = "completed";
      await purchase.save();

      // Unlock lectures for the user
      await Lecture.updateMany(
        { _id: { $in: purchase.courseId.lectures } },
        { $set: { isPreviewFree: true } }
      );

      // Add course to user's enrolledCourses
      await User.findByIdAndUpdate(purchase.userId, {
        $addToSet: { enrolledCourses: purchase.courseId._id },
      });

      // Add user to course's enrolledStudents
      await Course.findByIdAndUpdate(purchase.courseId._id, {
        $addToSet: { enrolledStudents: purchase.userId },
      });

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      return res.status(500).json({ success: false, error: "Internal server error" });
    }
  }

  return res.status(200).json({ success: true, message: "Unhandled event" });
};

// Get course details along with purchase status
export const getCourseDetailsWithPurchaseStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.id;

    const course = await Course.findById(courseId).populate("creator lectures");
    if (!course) return res.status(404).json({ message: "Course not found!" });

    const purchased = await CoursePurchase.findOne({ userId, courseId });

    return res.status(200).json({
      course,
      purchased,
    });
  } catch (error) {
    console.error("Error fetching course details:", error);
    return res.status(500).json({ message: "Failed to get course details" });
  }
};

// Get all purchased courses
export const getAllPurchasedCourse = async (_, res) => {
  try {
    const purchasedCourses = await CoursePurchase.find({ status: "completed" }).populate("courseId");

    return res.status(200).json({
      purchasedCourses: purchasedCourses || [],
      message: "Purchased courses fetched successfully",
    });
  } catch (error) {
    console.error("Error fetching purchased courses:", error);
    return res.status(500).json({ message: "Failed to fetch purchased courses" });
  }
};
