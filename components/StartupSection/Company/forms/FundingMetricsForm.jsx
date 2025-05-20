"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function FundingMetricsForm({ colorCard = {}, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onChange({
      ...colorCard,
      [name]: value,
    })
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">Previous Funding Round</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="total_investment">Total Investment</Label>
          <Input
            id="total_investment"
            name="total_investment"
            value={colorCard.total_investment || ""}
            onChange={handleChange}
            placeholder="e.g., 5000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="no_of_investers">Number of Investors</Label>
          <Input
            id="no_of_investers"
            name="no_of_investers"
            value={colorCard.no_of_investers || ""}
            onChange={handleChange}
            placeholder="e.g., 12"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="last_round_investment">Valuation</Label>
          <Input
            id="last_round_investment"
            name="last_round_investment"
            value={colorCard.last_round_investment || ""}
            onChange={handleChange}
            placeholder="e.g., 2000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>
      </div>

      <h3 className="text-lg font-medium pt-4 border-t">Current Funding Round</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="fund_ask">Fund Ask</Label>
          <Input
            id="fund_ask"
            name="fund_ask"
            value={colorCard.fund_ask || ""}
            onChange={handleChange}
            placeholder="e.g., 10000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="valuation">Valuation</Label>
          <Input
            id="valuation"
            name="valuation"
            value={colorCard.valuation || ""}
            onChange={handleChange}
            placeholder="e.g., 50000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="raised_funds">Funds Raised</Label>
          <Input
            id="raised_funds"
            name="raised_funds"
            value={colorCard.raised_funds || ""}
            onChange={handleChange}
            placeholder="e.g., 7000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>
      </div>

      <h3 className="text-lg font-medium pt-4 border-t">Revenue Statistics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="last_year_revenue">Last Year Revenue (FY 23)</Label>
          <Input
            id="last_year_revenue"
            name="last_year_revenue"
            value={colorCard.last_year_revenue || ""}
            onChange={handleChange}
            placeholder="e.g., 3000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="target">Target (FY 24)</Label>
          <Input
            id="target"
            name="target"
            value={colorCard.target || ""}
            onChange={handleChange}
            placeholder="e.g., 6000000"
            className="border-white/20 bg-[var(--background-tertiary)]"
          />
        </div>
      </div>
    </div>
  )
}
