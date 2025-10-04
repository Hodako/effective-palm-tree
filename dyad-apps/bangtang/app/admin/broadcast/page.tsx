"use client";

import React, { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import { sendBroadcast } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      Send Broadcast to All Users
    </Button>
  );
}

export default function BroadcastPage() {
  const [state, formAction] = useFormState(sendBroadcast, { success: false, message: "" });

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success("Broadcast sent!", { description: state.message });
      } else {
        toast.error("Broadcast failed", { description: state.message });
      }
    }
  }, [state]);

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Send Broadcast Email</h1>
      <Card className="max-w-3xl">
        <CardHeader>
          <CardTitle>Compose Message</CardTitle>
          <CardDescription>
            This message will be sent to every registered user in the database. Use with caution.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={10} required />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>
    </>
  );
}