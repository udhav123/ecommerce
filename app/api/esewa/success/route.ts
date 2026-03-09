import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { ESEWA_MERCHANT_CODE, ESEWA_SECRET_KEY, ESEWA_URL } from "@/lib/esewa";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const data = searchParams.get("data");

  if (!data) {
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?error=missing_data`);
  }

  try {
    // Decode the base64 data sent by eSewa
    const decodedData = Buffer.from(data, "base64").toString("utf-8");
    const parsedData = JSON.parse(decodedData);

    const {
      transaction_code,
      transaction_uuid,
      total_amount,
      status,
      signature
    } = parsedData;

    // Verify the signature
    const message = `transaction_code=${transaction_code},status=${status},total_amount=${total_amount},transaction_uuid=${transaction_uuid},product_code=${ESEWA_MERCHANT_CODE},signed_field_names=transaction_code,status,total_amount,transaction_uuid,product_code,signed_field_names`;
    
    const expectedSignature = crypto
      .createHmac("sha256", ESEWA_SECRET_KEY)
      .update(message)
      .digest("base64");

    if (signature !== expectedSignature) {
      console.error("Signature verification failed");
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?error=invalid_signature`);
    }

    if (status !== "COMPLETE") {
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?error=payment_failed`);
    }

    // Call eSewa Status API to double-check transaction
    const statusCheckUrl = `${ESEWA_URL}/api/epay/transaction/status/?product_code=${ESEWA_MERCHANT_CODE}&total_amount=${total_amount}&transaction_uuid=${transaction_uuid}`;
    
    const statusCheckResponse = await fetch(statusCheckUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const statusData = await statusCheckResponse.json();

    if (statusData.status !== "COMPLETE") {
       return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?error=payment_status_incomplete`);
    }

    // Payment is completely verified here. 
    // In a real app we'd update the database to mark order as paid.
    
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/success`);

  } catch (error) {
    console.error("Error verifying eSewa payment:", error);
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?error=verification_error`);
  }
}
