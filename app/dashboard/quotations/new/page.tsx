"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { CalendarIcon, Loader2 } from "lucide-react"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createQuotation } from "@/app/actions/quotations"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"

const formSchema = z.object({
  clientId: z.string({
    required_error: "Please select a client.",
  }),
  vehicleType: z.string().min(2, {
    message: "Vehicle type must be at least 2 characters.",
  }),
  durationMonths: z.coerce.number().min(1, {
    message: "Duration must be at least 1 month.",
  }),
  notes: z.string().optional(),
})

export default function NewQuotationPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vehicleType: "",
      durationMonths: 12,
      notes: "",
    },
  })

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)
    try {
        // Call Server Action
        await createQuotation(values)
        toast.success("Quotation draft created successfully")
        router.push("/dashboard/quotations")
    } catch (error) {
        toast.error("Failed to create quotation")
    } finally {
        setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Create New Quotation</h3>
            <p className="text-sm text-muted-foreground">
                Start a new lease quotation workflow.
            </p>
          </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
          <Card>
              <CardHeader>
                  <CardTitle>Lease Details</CardTitle>
                  <CardDescription>Enter the requirements for the lease.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="clientId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Client</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a client" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="client-1">Acme Corp</SelectItem>
                              <SelectItem value="client-2">Globex Inc</SelectItem>
                              <SelectItem value="client-3">Soylent Corp</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormDescription>
                            Select the corporate client for this lease.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="vehicleType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Vehicle Preference</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Toyota Camry 2024 or similar" {...field} />
                          </FormControl>
                          <FormDescription>
                            Specify the make/model or category requested.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="durationMonths"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Duration (Months)</FormLabel>
                          <FormControl>
                            <Input type="number" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Any special requirements or comments..."
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Draft
                    </Button>
                  </form>
                </Form>
              </CardContent>
          </Card>
      </div>
    </div>
  )
}
