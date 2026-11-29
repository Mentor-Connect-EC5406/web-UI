import type { PayhereCheckoutResponse } from '@/data/payments';

/**
 * Submits a hidden POST form to PayHere's hosted checkout URL so the user
 * is redirected directly into the PayHere payment gateway.
 */
export function submitPayhereCheckout(checkout: PayhereCheckoutResponse): void {
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = checkout.checkoutUrl;

  for (const [key, value] of Object.entries(checkout.fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = key;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
}
