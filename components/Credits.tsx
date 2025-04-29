import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Button } from "./ui/button";
import { CREDIT_PACKAGES } from "@/types/payment";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Credits({
  userId,
  currentCredits,
}: {
  userId: string;
  currentCredits: number;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const stripePromise = loadStripe(
    process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
  );

  const handlePurchase = async (packageId: string) => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          packageId,
          userId,
        }),
      });

      const { sessionId } = await response.json();
      // Redirect to Stripe Checkout URL
      const stripe = await stripePromise;
      await stripe?.redirectToCheckout({ sessionId });
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-muted-foreground">
        Credits Balance
      </h3>
      <div className="flex items-center gap-4">
        <p className="text-2xl font-semibold">{currentCredits}</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              Buy Credits
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Purchase Credits</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              {CREDIT_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex justify-between items-center p-4 border rounded-lg hover:border-primary transition-colors"
                >
                  <div>
                    <h3 className="font-semibold">{pkg.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      ${(pkg.price / 100).toFixed(2)}
                    </p>
                  </div>
                  <Button
                    onClick={() => handlePurchase(pkg.id)}
                    disabled={isLoading}
                  >
                    Purchase
                  </Button>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
