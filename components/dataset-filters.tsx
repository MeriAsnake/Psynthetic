"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"

interface DatasetFiltersProps {
  onFiltersChange?: (filters: any) => void
}

export function DatasetFilters({ onFiltersChange }: DatasetFiltersProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedDifficulties, setSelectedDifficulties] = useState<string[]>([])

  const handleCategoryChange = (category: string, checked: boolean) => {
    const updated = checked
      ? [...selectedCategories, category]
      : selectedCategories.filter(c => c !== category)
    setSelectedCategories(updated)
    onFiltersChange?.({ categories: updated, difficulties: selectedDifficulties })
  }

  const handleDifficultyChange = (difficulty: string, checked: boolean) => {
    const updated = checked
      ? [...selectedDifficulties, difficulty]
      : selectedDifficulties.filter(d => d !== difficulty)
    setSelectedDifficulties(updated)
    onFiltersChange?.({ categories: selectedCategories, difficulties: updated })
  }

  return (
    <div className="space-y-6">
      <Card >
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "Mathematics", count: 1 },
            { name: "Physics", count: 1 },
            { name: "Chemistry", count: 1 },
          ].map((category) => (
            <div key={category.name} className="flex items-center space-x-2">
              <Checkbox
                id={category.name}
                onCheckedChange={(checked) => handleCategoryChange(category.name, !!checked)}
              />
              <Label htmlFor={category.name} className="flex-1 cursor-pointer">
                {category.name}
              </Label>
              <Badge variant="secondary" className="text-xs">
                {category.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Difficulty</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {["Intermediate", "Advanced", "Expert"].map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={level}
                onCheckedChange={(checked) => handleDifficultyChange(level, !!checked)}
              />
              <Label htmlFor={level} className="cursor-pointer">
                {level}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Range</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Slider
              defaultValue={[0, 30]}
              max={30}
              step={1}
              className="w-full"
              onValueChange={(value) => onFiltersChange?.({
                categories: selectedCategories,
                difficulties: selectedDifficulties,
                priceRange: value
              })}
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>$0</span>
              <span>$30</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
