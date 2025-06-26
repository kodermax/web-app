"use client"

import { Badge } from "@/components/ui/badge"

interface ProductAttributesProps {
    attributes: Record<string, string>
    className?: string
}

export default function ProductAttributes({ attributes, className }: ProductAttributesProps) {
    if (!attributes || Object.keys(attributes).length === 0) {
        return null
    }

    return (
        <div className={`space-y-3 ${className}`}>
            <h3 className="font-medium">Характеристики</h3>
            <div className="space-y-2">
                {Object.entries(attributes).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                        <span className="text-sm text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </span>
                        <span className="text-sm font-medium">{value}</span>
                    </div>
                ))}
            </div>
        </div>
    )
} 