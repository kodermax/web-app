// apps/web/src/features/products/components/product-specifications.tsx
"use client"

interface ProductSpecificationsProps {
    specifications: Record<string, string>
    className?: string
    description?: string
}

export default function ProductSpecifications({ specifications, className, description }: ProductSpecificationsProps) {
    if (!specifications || Object.keys(specifications).length === 0) {
        return null
    }
    return (
        <div className={`space-y-2 sm:space-y-3 ${className}`}>
            <h3 className="font-medium text-sm sm:text-base">Product specifications</h3>
            {description && <p className="text-xs sm:text-sm text-muted-foreground mb-2">{description}</p>}
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-100 rounded-md">
                    <tbody>
                        {Object.entries(specifications).map(([key, value]) => (
                            <tr key={key} className="border-b border-gray-100 last:border-0">
                                <td className="py-2 px-3 text-muted-foreground capitalize text-xs sm:text-sm w-1/2">
                                    {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                                </td>
                                <td className="py-2 px-3 font-medium text-xs sm:text-sm w-1/2">{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
} 