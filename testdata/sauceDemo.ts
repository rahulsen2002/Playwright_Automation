import type { CheckoutDetails } from '../src/types';

export const sauceDemoConfig = {
  baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com/',
  username: process.env.SAUCEDEMO_USERNAME ?? 'standard_user',
  password: process.env.SAUCEDEMO_PASSWORD ?? 'secret_sauce',
  checkoutDetails: {
    firstName: process.env.CHECKOUT_FIRST_NAME ?? 'Rahul',
    lastName: process.env.CHECKOUT_LAST_NAME ?? 'Sen',
    postalCode: process.env.CHECKOUT_POSTAL_CODE ?? '10001',
  } satisfies CheckoutDetails,
};