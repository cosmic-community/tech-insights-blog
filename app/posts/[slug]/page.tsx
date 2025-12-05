// app/posts/[slug]/page.tsx
import { getPost, getPosts } from '@/lib/cosmic'
import { Post } from '@/types'
import ReactMarkdown from 'react-markdown'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const posts = await getPosts() as Post[]
  
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug) as Post | null

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []
  const featuredImage = post.metadata?.featured_image

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {post.title}
        </h1>
        
        {post.metadata?.excerpt && (
          <p className="text-xl text-gray-600 mb-6">
            {post.metadata.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
          {post.metadata?.published_date && (
            <time dateTime={post.metadata.published_date}>
              {new Date(post.metadata.published_date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
          )}

          {author && (
            <>
              <span>•</span>
              <a 
                href={`/authors/${author.slug}`}
                className="hover:text-primary transition-colors"
              >
                By {author.metadata?.name || author.title}
              </a>
            </>
          )}
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <a
                key={category.id}
                href={`/categories/${category.slug}`}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
              >
                {category.metadata?.name || category.title}
              </a>
            ))}
          </div>
        )}

        {/* Featured Image */}
        {featuredImage && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-auto"
            />
          </div>
        )}
      </header>

      {/* Content */}
      <div className="prose-custom max-w-none">
        <ReactMarkdown>{post.metadata?.content || ''}</ReactMarkdown>
      </div>

      {/* Author Bio */}
      {author && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex items-start gap-4">
            {author.metadata?.profile_photo && (
              <img
                src={`${author.metadata.profile_photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                width={80}
                height={80}
                className="rounded-full"
              />
            )}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {author.metadata?.name || author.title}
              </h3>
              {author.metadata?.bio && (
                <p className="text-gray-600 mb-3">{author.metadata.bio}</p>
              )}
              <div className="flex gap-4">
                {author.metadata?.twitter && (
                  <a
                    href={`https://twitter.com/${author.metadata.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark transition-colors"
                  >
                    Twitter
                  </a>
                )}
                {author.metadata?.linkedin && (
                  <a
                    href={author.metadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
                {author.metadata?.github && (
                  <a
                    href={`https://github.com/${author.metadata.github}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary-dark transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}