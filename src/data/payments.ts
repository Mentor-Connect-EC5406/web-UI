import { useMutation } from '@tanstack/react-query';
import { api } from './http';

export interface CreatePayhereCheckoutInput {
  bookingId?: string;
  slotId?: string;
  mentorId?: string;
  topic?: string;
  returnUrl?: string;
  cancelUrl?: string;
}

export interface PayhereCheckoutResponse {
  paymentId: string;
  bookingId: string | null;
  checkoutUrl: string;
  sandbox: boolean;
  fields: {
    merchant_id: string;
    return_url: string;
    cancel_url: string;
    notify_url: string;
    order_id: string;
    items: string;
    currency: string;
    amount: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
    hash: string;
  };
}

export const paymentsApi = {
  createPayhereCheckout: (input: CreatePayhereCheckoutInput) =>
    api<PayhereCheckoutResponse>('/api/payments/payhere/checkout', {
      method: 'POST',
      body: input,
    }),
};

export const useCreatePayhereCheckout = () =>
  useMutation({
    mutationFn: paymentsApi.createPayhereCheckout,
  });
