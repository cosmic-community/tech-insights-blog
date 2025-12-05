import { Category } from '@/types'
import Link from 'next/link'

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const icon = category.metadata?.icon

  return (
    <Link href={`/categories/${category.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow h-full">
        {icon && (
          <div className="mb-4">
            <img
              src={`${icon.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={category.metadata?.name || category.title}
              width={100}
              height={100}
              className="rounded-lg"
            />
          </div>
        )}
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
          {category.metadata?.name || category.title}
        </h3>
        {category.metadata?.description && (
          <p className="text-gray-600">
            {category.metadata.description}
          </p>
        )}
      </div>
    </Link>
  )
}