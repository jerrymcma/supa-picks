import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing STRIPE_SECRET_KEY environment variable');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});

export const SUBSCRIPTION_PLANS = {
  monthly: {
    name: 'Monthly Unlimited',
    price: 18,
    priceId: process.env.STRIPE_PRICE_ID_MONTHLY!,
    interval: 'month' as const,
    features: [
      'Unlimited Premium Picks',
      'All 6 Sport Categories',
      'Real-time Notifications',
      'Advanced Analytics',
      'Sportsbook Integration',
      '90%+ Win Rate Picks',
    ],
  },
  yearly: {
    name: 'Yearly Unlimited',
    price: 188,
    priceId: process.env.STRIPE_PRICE_ID_YEARLY!,
    interval: 'year' as const,
    features: [
      'Unlimited Premium Picks',
      'All 6 Sport Categories',
      'Real-time Notifications',
      'Advanced Analytics',
      'Sportsbook Integration',
      '90%+ Win Rate Picks',
      'Priority Support',
      'Early Access to New Features',
    ],
    savings: '$28 saved vs monthly',
  },
};

export async function createCheckoutSession(
  userId: string,
  email: string,
  priceId: string,
  successUrl: string,
  cancelUrl: string
): Promise<Stripe.Checkout.Session> {
  return await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    customer_email: email,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: {
      userId,
    },
    subscription_data: {
      metadata: {
        userId,
      },
    },
  });
}

export async function createBillingPortalSession(
  customerId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  return await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}

export async function cancelSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
  return await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: true,
  });
}

export async function reactivateSubscription(subscriptionId: string): Promise<Stripe.Subscription> {
  return await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: false,
  });
}
