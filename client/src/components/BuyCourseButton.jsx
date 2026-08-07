import React from "react";
import { Button } from "@/components/ui/button";
import { useCreateCheckoutSessionMutation } from "@/features/api/purchaseApi";
import { Loader2 } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "sonner";

const BuyCourseButton = ({ courseId, courseTitle }) => {
  const [createCheckoutSession, { isLoading }] = useCreateCheckoutSessionMutation();
  const user = useSelector((state) => state.auth.user);

  const purchaseCourseHandler = async () => {
    if (!courseId) return toast.error("Invalid course ID");

    try {
      const res = await createCheckoutSession({ courseId }).unwrap();
      const { razorpayOrderId, order } = res;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_ID_KEY,
        amount: order.amount,
        currency: order.currency,
        name: "Your LMS Name",
        description: courseTitle,
        image: "/logo.png",
        order_id: razorpayOrderId,
        handler: async function (response) {
          try {
            // Verify payment at backend
            await fetch("/api/purchase/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...response, courseId }),
            });
            window.location.href = `/course-progress/${courseId}`;
          } catch (err) {
            toast.error("Payment verification failed!");
          }
        },
        prefill: { name: user?.name, email: user?.email },
        theme: { color: "#3399cc" },
      };
      console.log("ENV =>", import.meta.env);
      console.log("RAZORPAY KEY =>", import.meta.env.VITE_RAZORPAY_ID_KEY);
      console.log("Options =>", options);
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {

      console.error("Error creating checkout session:", err);
      toast.error(err?.data?.message || "Failed to create checkout session.");
    }
  };

  return (
    <Button className="w-full" onClick={purchaseCourseHandler} disabled={isLoading}>
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait...
        </>
      ) : (
        "Purchase Course"
      )}
    </Button>
  );
};

export default BuyCourseButton;
