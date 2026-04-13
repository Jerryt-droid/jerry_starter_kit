import { v } from "convex/values";

// Reusable validators for payment attempt data
export const paymentAttemptValidators = {
  billing_date: v.number(),
  charge_type: v.string(),
  created_at: v.number(),
  failed_at: v.optional(v.number()),
  failed_reason: v.optional(
    v.object({
      code: v.string(),
      decline_code: v.optional(v.string()),
    }),
  ),
  invoice_id: v.string(),
  paid_at: v.optional(v.number()),
  payment_id: v.string(),
  statement_id: v.string(),
  status: v.string(),
  updated_at: v.number(),
  payer: v.object({
    email: v.string(),
    first_name: v.string(),
    last_name: v.string(),
    user_id: v.string(),
  }),
  payment_source: v.object({
    card_type: v.string(),
    last4: v.string(),
  }),
  subscription_items: v.array(
    v.object({
      amount: v.object({
        amount: v.number(),
        amount_formatted: v.string(),
        currency: v.string(),
        currency_symbol: v.string(),
      }),
      plan: v.object({
        id: v.string(),
        name: v.string(),
        slug: v.string(),
        amount: v.number(),
        currency: v.string(),
        period: v.string(),
        interval: v.number(),
      }),
      status: v.string(),
      period_start: v.number(),
      period_end: v.number(),
    }),
  ),
  totals: v.object({
    grand_total: v.object({
      amount: v.number(),
      amount_formatted: v.string(),
      currency: v.string(),
      currency_symbol: v.string(),
    }),
    subtotal: v.object({
      amount: v.number(),
      amount_formatted: v.string(),
      currency: v.string(),
      currency_symbol: v.string(),
    }),
    tax_total: v.object({
      amount: v.number(),
      amount_formatted: v.string(),
      currency: v.string(),
      currency_symbol: v.string(),
    }),
  }),
};

// Combined validator for the complete payment attempt data
export const paymentAttemptDataValidator = v.object(paymentAttemptValidators);

// Schema validator (includes the userId link)
export const paymentAttemptSchemaValidator = v.object({
  ...paymentAttemptValidators,
  userId: v.optional(v.id("users")),
});

// Helper function to transform webhook data to our format
// Validates required nested fields before accessing them
export function transformWebhookData(data: Record<string, unknown>) {
  if (
    !data ||
    typeof data !== "object" ||
    !data.payer ||
    !data.payment_source ||
    !data.subscription_items ||
    !data.totals
  ) {
    throw new Error("Invalid payment webhook data: missing required fields");
  }

  const payer = data.payer as Record<string, unknown>;
  const paymentSource = data.payment_source as Record<string, unknown>;
  const totals = data.totals as Record<string, unknown>;
  const grandTotal = totals.grand_total as Record<string, unknown>;
  const subtotal = totals.subtotal as Record<string, unknown>;
  const taxTotal = totals.tax_total as Record<string, unknown>;

  if (!grandTotal || !subtotal || !taxTotal) {
    throw new Error("Invalid payment webhook data: missing totals fields");
  }

  return {
    billing_date: data.billing_date as number,
    charge_type: data.charge_type as string,
    created_at: data.created_at as number,
    failed_at: (data.failed_at as number) || undefined,
    failed_reason:
      (data.failed_reason as { code: string; decline_code?: string }) ||
      undefined,
    invoice_id: data.invoice_id as string,
    paid_at: (data.paid_at as number) || undefined,
    payment_id: data.payment_id as string,
    statement_id: data.statement_id as string,
    status: data.status as string,
    updated_at: data.updated_at as number,
    payer: {
      email: payer.email as string,
      first_name: payer.first_name as string,
      last_name: payer.last_name as string,
      user_id: payer.user_id as string,
    },
    payment_source: {
      card_type: paymentSource.card_type as string,
      last4: paymentSource.last4 as string,
    },
    subscription_items: (
      data.subscription_items as Array<Record<string, unknown>>
    ).map((item) => ({
      amount: {
        amount: (item.amount as Record<string, unknown>).amount as number,
        amount_formatted: (item.amount as Record<string, unknown>)
          .amount_formatted as string,
        currency: (item.amount as Record<string, unknown>).currency as string,
        currency_symbol: (item.amount as Record<string, unknown>)
          .currency_symbol as string,
      },
      plan: {
        id: (item.plan as Record<string, unknown>).id as string,
        name: (item.plan as Record<string, unknown>).name as string,
        slug: (item.plan as Record<string, unknown>).slug as string,
        amount: (item.plan as Record<string, unknown>).amount as number,
        currency: (item.plan as Record<string, unknown>).currency as string,
        period: (item.plan as Record<string, unknown>).period as string,
        interval: (item.plan as Record<string, unknown>).interval as number,
      },
      status: item.status as string,
      period_start: item.period_start as number,
      period_end: item.period_end as number,
    })),
    totals: {
      grand_total: {
        amount: grandTotal.amount as number,
        amount_formatted: grandTotal.amount_formatted as string,
        currency: grandTotal.currency as string,
        currency_symbol: grandTotal.currency_symbol as string,
      },
      subtotal: {
        amount: subtotal.amount as number,
        amount_formatted: subtotal.amount_formatted as string,
        currency: subtotal.currency as string,
        currency_symbol: subtotal.currency_symbol as string,
      },
      tax_total: {
        amount: taxTotal.amount as number,
        amount_formatted: taxTotal.amount_formatted as string,
        currency: taxTotal.currency as string,
        currency_symbol: taxTotal.currency_symbol as string,
      },
    },
  };
}
