const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  try {
    const { amount } = await request.json();

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: "php",
      automatic_payment_methods: { enabled: true },
    });

    console.log(paymentIntent);
    return Response.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Internal Error: ", error.message);

    return Response.json(
      { error: `Internal Server Error: ${error.message}` },
      { status: 500 }
    );
  }
}
