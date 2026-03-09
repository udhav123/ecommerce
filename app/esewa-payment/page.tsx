import { ESEWA_MERCHANT_CODE, ESEWA_URL, generateEsewaSignature } from "@/lib/esewa";
import { redirect } from "next/navigation";
import { EsewaForm } from "./EsewaForm";

export default async function EsewaPaymentPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const amount = params?.amount as string;
  const uuid = params?.uuid as string;

  if (!amount || !uuid) {
    redirect("/");
  }

  const signature = generateEsewaSignature(
    Number(amount),
    uuid,
    ESEWA_MERCHANT_CODE
  );

  const successUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/esewa/success`;
  const failureUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout`;

  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 flex-col space-y-4">
      <h1 className="text-2xl font-bold">Redirecting to eSewa...</h1>
      <p className="text-gray-500">Please wait while we redirect you to the payment gateway.</p>
      
      <EsewaForm
        amount={amount}
        uuid={uuid}
        signature={signature}
        successUrl={successUrl}
        failureUrl={failureUrl}
        esewaUrl={ESEWA_URL}
        merchantCode={ESEWA_MERCHANT_CODE}
      />
    </div>
  );
}
