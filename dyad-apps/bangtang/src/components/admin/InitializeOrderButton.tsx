"use client";

import { Button } from "@/src/components/ui/button";
import { toast } from "sonner";
import { reorderProducts } from "@/app/admin/products/actions";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export function InitializeOrderButton() {
    const [isLoading, setIsLoading] = useState(false);

    const handleInitialize = async () => {
        setIsLoading(true);
        const result = await reorderProducts();
        if (result.success) {
            toast.success(result.message);
        } else {
            toast.error("Failed to initialize order", { description: result.message });
        }
        setIsLoading(false);
    };

    return (
        <div className="p-4 mb-4 border border-yellow-300 bg-yellow-50 rounded-md text-yellow-800">
            <p className="font-semibold">Action Required</p>
            <p className="text-sm mb-2">Product stacking order needs to be initialized. Click the button below to set a default order for all products.</p>
            <Button onClick={handleInitialize} disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Initialize Product Order
            </Button>
        </div>
    );
}