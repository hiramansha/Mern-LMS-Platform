"use client";

import { CardElement, Elements, useElements, useStripe } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useRouter } from "next/navigation";
import { useState } from "react";

const stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

function InnerCheckout({ courseId, amount }: { courseId: string; amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const pay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setBusy(true);
    setStatus("Preparing payment...");

    const base = process.env.NEXT_PUBLIC_SERVER_URI || "http://localhost:8000/api/v1";
    const intentRes = await fetch(`${base}/payment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ amount }),
    });
    const intentJson = await intentRes.json().catch(() => ({}));

    if (!intentJson.client_secret) {
      setStatus(intentJson.message || "Sign in first");
      setBusy(false);
      return;
    }

    const card = elements.getElement(CardElement);
    if (!card) {
      setBusy(false);
      return;
    }

    const result = await stripe.confirmCardPayment(intentJson.client_secret, {
      payment_method: { card },
    });

    if (result.error) {
      setStatus(result.error.message || "Payment failed");
      setBusy(false);
      return;
    }

    const orderRes = await fetch(`${base}/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ courseId, payment_info: result.paymentIntent }),
    });

    if (!orderRes.ok) {
      setStatus("Payment succeeded, order sync pending");
      setBusy(false);
      return;
    }

    router.push(`/course-access/${courseId}`);
  };

  return (
    <form onSubmit={pay} className="mt-6 rounded-2xl border p-5 dark:border-slate-800 space-y-4">
      <div className="rounded-lg border p-3 bg-white dark:bg-slate-950">
        <CardElement />
      </div>
      <button type="submit" disabled={busy || !stripe} className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium">
        {busy ? "Processing..." : `Pay $${amount}`}
      </button>
      {status && <p className="text-sm text-slate-500">{status}</p>}
    </form>
  );
}

export default function CheckoutForm({ courseId, amount }: { courseId: string; amount: number }) {
  if (!stripePromise) {
    return (
      <p className="mt-4 text-xs text-amber-500">
        Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY in client/.env.local to enable card checkout.
      </p>
    );
  }
  return (
    <Elements stripe={stripePromise}>
      <InnerCheckout courseId={courseId} amount={amount} />
    </Elements>
  );
}
