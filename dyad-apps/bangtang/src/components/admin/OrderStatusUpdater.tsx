"use client";

import React from "react";
import { useFormState } from "react-dom";
import { toast } from "sonner";
import { updateOrderStatus } from "@/app/admin/orders/actions";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Button } from "@/src/components/ui/button";

const ORDER_STATUSES = ["PROCESSING", "PAYMENT_VERIFIED", "COMPLETED", "CANCELLED"];

interface OrderStatusUpdaterProps {
  orderId: string;
  currentStatus: string;
}

export function OrderStatusUpdater({ orderId, currentStatus }: OrderStatusUpdaterProps) {
  const [selectedStatus, setSelectedStatus] = React.useState(currentStatus);

  const handleUpdate = async () => {
    const toastId = toast.loading("Updating status...");
    const result = await updateOrderStatus(orderId, selectedStatus);
    if (result.success) {
      toast.success("Status updated!", { id: toastId });
    } else {
      toast.error("Update failed.", { id: toastId, description: result.message });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Change status" />
        </SelectTrigger>
        <SelectContent>
          {ORDER_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {status.replace("_", " ")}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button onClick={handleUpdate} disabled={selectedStatus === currentStatus}>
        Update Status
      </Button>
    </div>
  );
}