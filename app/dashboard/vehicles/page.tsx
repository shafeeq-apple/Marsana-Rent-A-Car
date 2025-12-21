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
import { Plus, Car, AlertTriangle, CheckCircle, FileText } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { getDocumentStatus, getDocumentStatusColor } from "@/lib/vehicle-utils"

// Mock data type
type Vehicle = {
  id: string
  make: string
  model: string
  year: number
  plateNumber: string
  status: "AVAILABLE" | "ON_RENT" | "MAINTENANCE" | "RETIRED"
  branch: string
  documents: {
    type: string
    expiryDate: string
  }[]
}

// Mock data
const mockVehicles: Vehicle[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2024,
    plateNumber: "ABC-1234",
    status: "AVAILABLE",
    branch: "Main Branch",
    documents: [
      { type: "Registration", expiryDate: "2025-12-01" }, // Valid
      { type: "Insurance", expiryDate: "2025-11-15" },
    ]
  },
  {
    id: "2",
    make: "Hyundai",
    model: "Elantra",
    year: 2023,
    plateNumber: "XYZ-9876",
    status: "ON_RENT",
    branch: "Airport",
    documents: [
      { type: "Registration", expiryDate: "2024-02-01" }, // Expired (mock date assumed past)
      { type: "Insurance", expiryDate: "2025-06-01" },
    ]
  },
  {
    id: "3",
    make: "Kia",
    model: "Sportage",
    year: 2024,
    plateNumber: "KSA-5555",
    status: "MAINTENANCE",
    branch: "Main Branch",
    documents: [
      { type: "Registration", expiryDate: "2025-01-05" }, // Critical (assuming near future)
      { type: "Insurance", expiryDate: "2025-12-31" },
    ]
  },
]

export default function VehiclesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Vehicles</h2>
        <Button asChild>
            <Link href="/dashboard/vehicles/new">
                <Plus className="mr-2 h-4 w-4" /> Add Vehicle
            </Link>
        </Button>
      </div>
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle Info</TableHead>
              <TableHead>Plate Number</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Documents</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockVehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-muted-foreground" />
                    {vehicle.make} {vehicle.model} <span className="text-xs text-muted-foreground">({vehicle.year})</span>
                  </div>
                </TableCell>
                <TableCell>{vehicle.plateNumber}</TableCell>
                <TableCell>{vehicle.branch}</TableCell>
                <TableCell>
                  <Badge variant={
                    vehicle.status === "AVAILABLE" ? "default" :
                    vehicle.status === "ON_RENT" ? "secondary" :
                    vehicle.status === "MAINTENANCE" ? "destructive" : "outline"
                  }>
                    {vehicle.status}
                  </Badge>
                </TableCell>
                <TableCell>
                    <div className="flex gap-2">
                        <TooltipProvider>
                            {vehicle.documents.map((doc, idx) => {
                                const status = getDocumentStatus(doc.expiryDate)
                                const colorClass = getDocumentStatusColor(status)
                                
                                return (
                                    <Tooltip key={idx}>
                                        <TooltipTrigger>
                                            <div className={`p-1.5 rounded-md border ${colorClass}`}>
                                                <FileText className="h-4 w-4" />
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p className="font-semibold">{doc.type}</p>
                                            <p className="text-xs">Expires: {doc.expiryDate}</p>
                                            <p className="text-xs font-bold mt-1">{status}</p>
                                        </TooltipContent>
                                    </Tooltip>
                                )
                            })}
                        </TooltipProvider>
                    </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm">Edit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
