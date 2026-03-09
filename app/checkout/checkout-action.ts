"use server";

import { CartItem } from "@/store/cart-store";
import { redirect } from "next/navigation";
import crypto from "crypto";

export const checkoutAction = async (formData: FormData): Promise<void> => {
  const itemsJson = formData.get("items") as string;
  const items = JSON.parse(itemsJson) as CartItem[];
  
  // Calculate total amount in cents then convert to dollars for eSewa
  const totalAmountInCents = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const totalAmount = totalAmountInCents / 100;

  // Generate a unique transaction UUID
  const transactionUuid = crypto.randomUUID();

  // Redirect to our local intermediate page which will post the form to eSewa
  redirect(`/esewa-payment?amount=${totalAmount}&uuid=${transactionUuid}`);
};
