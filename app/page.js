"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

import Checkout from "@/components/Checkout";
import convertToSubcurrency from "@/lib/convertToSubcurrency";
import getStripePublishableKey from "@/lib/getStripeKey";

const publishableKey = getStripePublishableKey();
if (publishableKey === undefined) {
  throw new Error("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not defined");
}

const stripePromise = loadStripe(publishableKey);

const Home = () => {
  const amount = 25.99;
  return (
    <main className="max-w-6xl mx-auto p-10 text-white text-center border m-10 rouded-md bg-gradient-to-tr from-blue-500 to-purple-500">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold mb-2">Aly</h1>
        <h2 className="text-2xl"> has requested</h2>
        <span className="font-boldd">₱{amount}</span>
      </div>

      <Elements
        stripe={stripePromise}
        options={{
          mode: "payment",
          amount: convertToSubcurrency(amount),
          currency: "php",
          theme: "night",
          labels: "floating",
        }}
      >
        <Checkout amount={amount} />
      </Elements>
    </main>
  );
};

export default Home;
