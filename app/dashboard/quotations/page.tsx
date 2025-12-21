import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function QuotationsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Quotations</h2>
        <Button asChild>
            <Link href="/dashboard/quotations/new">
                <Plus className="mr-2 h-4 w-4" /> New Quotation
            </Link>
        </Button>
      </div>
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Quote #</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Total Value</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             <TableRow>
                 <TableCell colSpan={6} className="h-24 text-center">
                     No quotations found.
                 </TableCell>
             </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
