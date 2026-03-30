import Stripe from "stripe"
import { Course, User, Order } from "../models/index.js"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    if (!process.env.STRIPE_WEBHOOK_SECRET) {
      console.error("Missing STRIPE_WEBHOOK_SECRET in .env");
      return res.status(500).send("Server configuration error: Missing Stripe Webhook Secret");
    }

    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
    console.log("Stripe Webhook Verified. Event Type:", event.type);
  } catch (err) {
    console.error("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    
    // We expect courseId and userId to be mapped in Stripe metadata payload from checkout
    const { courseId, userId } = session.metadata || {};

    if (courseId && userId) {
      try {
        const user = await User.findByPk(userId);
        const course = await Course.findByPk(courseId);

        if (user && course) {
            // Enroll safely via Junction Mapping
            await user.addEnrolledCourse(course);
            
            // Securely Log the Revenue
            await Order.create({
                amount: session.amount_total / 100, // Convert structural cents
                currency: session.currency || "INR",
                isPaid: session.payment_status === "paid",
                paidAt: new Date(),
                courseId: course.id,
                userId: user.id
            });
            console.log(`User ${userId} securely enrolled in course ${courseId}. Transaction Ledger recorded.`);
        }
      } catch (error) {
        console.error("Database constraint failed during fulfillment:", error);
      }
    }
  }

  res.status(200).send();
};
