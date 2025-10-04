"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/src/context/CartContext";
import { useSession } from "next-auth/react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { ShieldCheck, Loader2, Mail, CreditCard, CheckCircle, Gift, Users, Lock } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import Link from "next/link";
import { OrderSuccessAnimation } from "@/src/components/checkout/OrderSuccessAnimation";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Separator } from "@/src/components/ui/separator";
import { getR2PublicUrl } from "@/src/lib/r2";

interface PaymentSetting {
  key: string;
  value: string;
}

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const { data: session, status } = useSession({ required: true });
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<"BKASH" | "NAGAD" | "">("");
  const [transactionNumber, setTransactionNumber] = useState("");
  const [recipientEmails, setRecipientEmails] = useState<string[][]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [paymentSettings, setPaymentSettings] = useState<PaymentSetting[]>([]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Fetch payment settings
  useEffect(() => {
    const fetchPaymentSettings = async () => {
      try {
        const response = await fetch('/api/payment-settings');
        if (response.ok) {
          const data = await response.json();
          setPaymentSettings(data);
        }
      } catch (error) {
        console.error('Error fetching payment settings:', error);
      }
    };
    fetchPaymentSettings();
  }, []);

  // Initialize recipient emails - one email per quantity for each product
  React.useEffect(() => {
    if (cartItems.length > 0 && recipientEmails.length === 0) {
      const emails = cartItems.map(item =>
        Array(item.quantity).fill(session?.user?.email || "")
      );
      setRecipientEmails(emails);
    }
  }, [cartItems, session, recipientEmails.length]);

  const handleRecipientEmailChange = (productIndex: number, quantityIndex: number, email: string) => {
    const newEmails = [...recipientEmails];
    if (!newEmails[productIndex]) {
      newEmails[productIndex] = [];
    }
    newEmails[productIndex][quantityIndex] = email;
    setRecipientEmails(newEmails);
  };

  const getPaymentNumber = (method: string) => {
    if (method === "BKASH") {
      return paymentSettings.find(s => s.key === "BKASH_NUMBER")?.value || "01712345678";
    } else if (method === "NAGAD") {
      return paymentSettings.find(s => s.key === "NAGAD_NUMBER")?.value || "01812345678";
    }
    return "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!cartItems || cartItems.length === 0) {
      toast.error("Your cart is empty.");
      setIsLoading(false);
      return;
    }
    if (!paymentMethod) {
      toast.error("Please select a payment method.");
      setIsLoading(false);
      return;
    }
    if (!transactionNumber.trim()) {
      toast.error("Please enter the Transaction Number from your payment.");
      setIsLoading(false);
      return;
    }

    // Validate all recipient emails
    const allEmails = recipientEmails.flat();
    if (allEmails.some(email => !email.trim())) {
      toast.error("Please enter recipient email for all products.");
      setIsLoading(false);
      return;
    }

    // Convert recipient emails to cart items format
    const orderItems = cartItems.flatMap((item, productIndex) =>
      recipientEmails[productIndex].map((email, quantityIndex) => ({
        id: item.id,
        quantity: 1, // Each email gets 1 quantity
        price: item.price,
        recipientEmail: email,
      }))
    );

    const orderData = {
      cartItems: orderItems,
      paymentMethod,
      paymentNumber: getPaymentNumber(paymentMethod),
      transactionNumber,
      total,
    };

    try {
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "An unknown error occurred.");
      }

      toast.success("Order placed successfully!");
      clearCart();
      setIsOrderComplete(true);

    } catch (error: any) {
      toast.error("Order failed", {
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isOrderComplete) {
    return (
      <div className="container mx-auto px-4 py-12 flex items-center justify-center min-h-[calc(100vh-200px)]">
        <OrderSuccessAnimation />
      </div>
    );
  }

  if (cartItems.length === 0 && status === "authenticated") {
    return (
      <div className="container text-center py-24">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <p className="text-muted-foreground mt-2">Add some products to proceed to checkout.</p>
        <Button asChild className="mt-4">
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div className="text-center lg:text-left">
              <h1 className="text-2xl lg:text-4xl font-bold mb-2">Complete Your Purchase</h1>
              <p className="text-muted-foreground text-sm sm:text-base hidden sm:block">
                You're just one step away from gifting happiness! 🎁
              </p>
            </div>

            {/* Recipient Information */}
            <Card className="shadow-lg border-0 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-primary" />
                  Gift Recipients
                </CardTitle>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  Each quantity can be sent to a different recipient. Perfect for group gifts!
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                {cartItems.map((item, productIndex) => (
                  <div key={item.id} className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-lg border">
                      <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border">
                        <Image src={getR2PublicUrl(item.imageKey)} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Quantity: {item.quantity} × ৳{item.price.toFixed(2)}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-sm">
                        ৳{(item.price * item.quantity).toFixed(2)}
                      </Badge>
                    </div>

                    <div className="grid gap-3 sm:ml-20">
                      {Array.from({ length: item.quantity }, (_, quantityIndex) => (
                        <div key={quantityIndex} className="flex items-center gap-3 p-3 bg-white dark:bg-gray-900 rounded-md border">
                          <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <div className="flex-1">
                            <Label className="text-sm font-medium">
                              Recipient {quantityIndex + 1} Email
                            </Label>
                            <Input
                              type="email"
                              placeholder="recipient@example.com"
                              value={recipientEmails[productIndex]?.[quantityIndex] || ""}
                              onChange={(e) => handleRecipientEmailChange(productIndex, quantityIndex, e.target.value)}
                              className="mt-1"
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Choose your preferred payment method
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("BKASH")}
                    className={`flex items-center justify-center p-6 border-2 rounded-xl transition-all duration-200 ${
                      paymentMethod === "BKASH"
                        ? "border-primary bg-primary/5 shadow-lg scale-105"
                        : "border-border hover:border-primary/50 hover:shadow-md"
                    }`}
                  >
                    <img
                      src="https://vectorseek.com/wp-content/uploads/2023/06/bKash-Icon-Vector.jpg"
                      alt="bKash"
                      width={100}
                      height={50}
                      className="object-contain"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("NAGAD")}
                    className={`flex items-center justify-center p-6 border-2 rounded-xl transition-all duration-200 ${
                      paymentMethod === "NAGAD"
                        ? "border-primary bg-primary/5 shadow-lg scale-105"
                        : "border-border hover:border-primary/50 hover:shadow-md"
                    }`}
                  >
                    <img
                      src="https://vectorseek.com/wp-content/uploads/2022/02/vectorseek.com-Nagad-Logo-Vector.png"
                      alt="Nagad"
                      width={100}
                      height={50}
                      className="object-contain"
                    />
                  </button>
                </div>

                {paymentMethod && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="font-semibold text-green-800 dark:text-green-200">
                        Send payment to {paymentMethod}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-gray-900 p-3 rounded-md border">
                      <p className="text-2xl font-mono font-bold text-center">
                        {getPaymentNumber(paymentMethod)}
                      </p>
                      <p className="text-sm text-muted-foreground text-center mt-1">
                        Amount: ৳{total.toFixed(2)}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Transaction Number */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Transaction Details
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter the transaction number from your payment
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="transactionNumber" className="text-sm font-medium">
                      Transaction Number *
                    </Label>
                    <Input
                      id="transactionNumber"
                      type="text"
                      placeholder="Enter transaction number"
                      value={transactionNumber}
                      onChange={(e) => setTransactionNumber(e.target.value)}
                      className="mt-1"
                      required
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      This is the transaction ID from your bKash/Nagad app
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Place Order Button */}
            <div className="flex justify-center">
              <Button
                type="submit"
                onClick={handleSubmit}
                disabled={isLoading || !paymentMethod || !transactionNumber.trim()}
                className="w-full max-w-md h-12 text-base sm:text-lg font-semibold"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Processing Order...
                  </>
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Place Order - ৳{total.toFixed(2)}
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0 sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-md border">
                      <Image src={getR2PublicUrl(item.imageKey)} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.quantity} × ৳{item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-sm font-semibold">
                      ৳{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Subtotal</span>
                    <span>৳{total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tax</span>
                    <span className="text-green-600">Included</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>৳{total.toFixed(2)}</span>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <CheckCircle className="h-3 w-3" />
                    <span>30-day money back guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Gift className="h-3 w-3" />
                    <span>Instant digital delivery</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}