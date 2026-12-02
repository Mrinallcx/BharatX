import { createAuthClient } from 'better-auth/react';
import { dodopaymentsClient } from '@dodopayments/better-auth';
import { polarClient } from '@polar-sh/better-auth';
import { getAppOrigin } from '@/lib/site-metadata';

const authBaseURL = getAppOrigin();

// Only include DodoPayments plugin if API key is provided
export const betterauthClient = createAuthClient({
  baseURL: authBaseURL,
  plugins: process.env.DODO_PAYMENTS_API_KEY ? [dodopaymentsClient()] : [],
});

// Only include Polar plugin if access token is provided
export const authClient = createAuthClient({
  baseURL: authBaseURL,
  plugins: process.env.POLAR_ACCESS_TOKEN ? [polarClient()] : [],
});

export const { signIn, signOut, signUp, useSession } = authClient;
