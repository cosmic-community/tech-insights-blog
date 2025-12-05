import { Post } from '@/types'
import Link from 'next/link'

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const categories = post.metadata?.categories || []

  if (featured) {
    return (
      <Link href={`/posts/${post.slug}`} className="block group">
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
          {featuredImage && (
            <div className="relative h-64 md:h-full overflow-hidden">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}
          <div className="p-8 flex flex-col justify-center">
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((category) => (
                  <span
                    key={category.id}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {category.metadata?.name || category.title}
                  </span>
                ))}
              </div>
            )}
            <h3 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
              {post.title}
            </h3>
            {post.metadata?.excerpt && (
              <p className="text-gray-600 mb-4 text-lg">
                {post.metadata.excerpt}
              </p>
            )}
            {author && (
              <p className="text-sm text-gray-500">
                By {author.metadata?.name || author.title}
              </p>
            )}
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <article className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow h-full flex flex-col">
        {featuredImage && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-6 flex-1 flex flex-col">
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {categories.slice(0, 2).map((category) => (
                <span
                  key={category.id}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                >
                  {category.metadata?.name || category.title}
                </span>
              ))}
            </div>
          )}
          <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          {post.metadata?.excerpt && (
            <p className="text-gray-600 mb-4 flex-1">
              {post.metadata.excerpt}
            </p>
          )}
          {author && (
            <p className="text-sm text-gray-500 mt-auto">
              By {author.metadata?.name || author.title}
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}