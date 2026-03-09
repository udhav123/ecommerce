"use client";

import { useEffect, useRef } from "react";

interface Props {
  amount: string;
  uuid: string;
  signature: string;
  successUrl: string;
  failureUrl: string;
  esewaUrl: string;
  merchantCode: string;
}

export function EsewaForm({
  amount,
  uuid,
  signature,
  successUrl,
  failureUrl,
  esewaUrl,
  merchantCode,
}: Props) {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.submit();
    }
  }, []);

  return (
    <form
      ref={formRef}
      action={`${esewaUrl}/api/epay/main/v2/form`}
      method="POST"
      className="hidden"
    >
      <input type="hidden" name="amount" value={amount} />
      <input type="hidden" name="tax_amount" value="0" />
      <input type="hidden" name="total_amount" value={amount} />
      <input type="hidden" name="transaction_uuid" value={uuid} />
      <input type="hidden" name="product_code" value={merchantCode} />
      <input type="hidden" name="product_service_charge" value="0" />
      <input type="hidden" name="product_delivery_charge" value="0" />
      <input type="hidden" name="success_url" value={successUrl} />
      <input type="hidden" name="failure_url" value={failureUrl} />
      <input
        type="hidden"
        name="signed_field_names"
        value="total_amount,transaction_uuid,product_code"
      />
      <input type="hidden" name="signature" value={signature} />
      <button type="submit" className="hidden">
        Submit
      </button>
    </form>
  );
}
