import crypto from "crypto";

export const ESEWA_URL = process.env.NEXT_PUBLIC_ESEWA_URL || "https://rc-epay.esewa.com.np"; // Use Epay for UAT
export const ESEWA_MERCHANT_CODE = process.env.NEXT_PUBLIC_ESEWA_MERCHANT_CODE || "EPAYTEST";
export const ESEWA_SECRET_KEY = process.env.ESEWA_SECRET_KEY || "8gBm/:&EnhH.1/q";

export function generateEsewaSignature(
  total_amount: number,
  transaction_uuid: string,
  product_code: string
) {
  const message = `total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${product_code}`;
  
  const hash = crypto.createHmac("sha256", ESEWA_SECRET_KEY).update(message).digest("base64");
  return hash;
}
