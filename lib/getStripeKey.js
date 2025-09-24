function getStripePublishableKey() {
  return process.env.STRIPE_PUBLISHABLE_KEY;
}

export default getStripePublishableKey;
