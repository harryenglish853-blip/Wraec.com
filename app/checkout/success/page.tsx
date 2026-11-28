import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/cart/OrderConfirmation";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function CheckoutSuccessPage() {
  return (
    <div className="flex min-h-[90svh] items-center bg-ivory pt-32 pb-28 text-ink">
      <OrderConfirmation />
    </div>
  );
}
