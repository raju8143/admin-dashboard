import { useState, useMemo } from "react";
import { type Sale, MOCK_SALES } from "@/lib/mock-data";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { format } from "date-fns";
import { ArrowUpDown, ChevronLeft, ChevronRight } from "lucide-react";

export default function Sales() {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const limit = 10;

  const filtered = useMemo(() => {
    let list = [...MOCK_SALES];
    if (status !== "all") list = list.filter(s => s.status === status);
    list.sort((a, b) => {
      let av: any = a[sortBy as keyof Sale] ?? "";
      let bv: any = b[sortBy as keyof Sale] ?? "";
      if (typeof av === "string" && sortBy !== "amount") av = av.toLowerCase();
      if (typeof bv === "string" && sortBy !== "amount") bv = bv.toLowerCase();
      if (av < bv) return sortOrder === "asc" ? -1 : 1;
      if (av > bv) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [status, sortBy, sortOrder]);

  const total = filtered.length;
  const pageData = filtered.slice((page - 1) * limit, page * limit);

  const toggleSort = (col: string) => {
    if (sortBy === col) setSortOrder(o => o === "asc" ? "desc" : "asc");
    else { setSortBy(col); setSortOrder("desc"); }
  };

  const getStatusColor = (s: string) => {
    if (s === "completed") return "bg-emerald-500/10 text-emerald-600 border-emerald-200 dark:border-emerald-800";
    if (s === "pending") return "bg-amber-500/10 text-amber-600 border-amber-200 dark:border-amber-800";
    if (s === "refunded") return "bg-destructive/10 text-destructive border-destructive/20";
    return "bg-muted text-muted-foreground border-border";
  };

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Sales</h2>
        <p className="text-muted-foreground mt-1">View and manage transactions.</p>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="Filter by status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="refunded">Refunded</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[120px]"><Button variant="ghost" onClick={() => toggleSort("orderNumber")} className="-ml-4 h-8">Order # <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
                  <TableHead><Button variant="ghost" onClick={() => toggleSort("customer")} className="-ml-4 h-8">Customer <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead><Button variant="ghost" onClick={() => toggleSort("amount")} className="-ml-4 h-8">Amount <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
                  <TableHead><Button variant="ghost" onClick={() => toggleSort("status")} className="-ml-4 h-8">Status <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
                  <TableHead className="text-right"><Button variant="ghost" onClick={() => toggleSort("date")} className="-mr-4 h-8 justify-end w-full">Date <ArrowUpDown className="ml-2 h-4 w-4" /></Button></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageData.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="h-32 text-center text-muted-foreground">No sales found matching your criteria.</TableCell></TableRow>
                ) : (
                  pageData.map((sale) => (
                    <TableRow key={sale.id} className="group transition-colors">
                      <TableCell className="font-medium font-mono text-sm">{sale.orderNumber}</TableCell>
                      <TableCell>{sale.customer}</TableCell>
                      <TableCell>{sale.product}</TableCell>
                      <TableCell className="font-medium">${sale.amount.toFixed(2)}</TableCell>
                      <TableCell><Badge variant="outline" className={`capitalize ${getStatusColor(sale.status)}`}>{sale.status}</Badge></TableCell>
                      <TableCell className="text-right text-muted-foreground">{format(new Date(sale.date), "MMM d, yyyy")}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-medium text-foreground">{total === 0 ? 0 : (page - 1) * limit + 1}</span> to <span className="font-medium text-foreground">{Math.min(page * limit, total)}</span> of <span className="font-medium text-foreground">{total}</span> results
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft className="h-4 w-4 mr-1" />Previous</Button>
              <Button variant="outline" size="sm" onClick={() => setPage(p => p + 1)} disabled={page >= Math.ceil(total / limit)}>Next<ChevronRight className="h-4 w-4 ml-1" /></Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
