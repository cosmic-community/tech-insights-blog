// app/authors/[slug]/page.tsx
import { getAuthor, getPostsByAuthor, getAuthors } from '@/lib/cosmic'
import { Author, Post } from '@/types'
import PostCard from '@/components/PostCard'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const authors = await getAuthors() as Author[]
  
  return authors.map((author) => ({
    slug: author.slug,
  }))
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug) as Author | null

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id) as Post[]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Author Header */}
      <div className="mb-12 text-center">
        {author.metadata?.profile_photo && (
          <div className="mb-6">
            <img
              src={`${author.metadata.profile_photo.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
              alt={author.metadata?.name || author.title}
              width={160}
              height={160}
              className="rounded-full mx-auto"
            />
          </div>
        )}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {author.metadata?.name || author.title}
        </h1>
        {author.metadata?.bio && (
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            {author.metadata.bio}
          </p>
        )}
        
        {/* Social Links */}
        <div className="flex justify-center gap-4">
          {author.metadata?.twitter && (
            <a
              href={`https://twitter.com/${author.metadata.twitter}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Twitter
            </a>
          )}
          {author.metadata?.linkedin && (
            <a
              href={author.metadata.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              LinkedIn
            </a>
          )}
          {author.metadata?.github && (
            <a
              href={`https://github.com/${author.metadata.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Author's Posts */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Posts by {author.metadata?.name || author.title}
        </h2>
        
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No posts by this author yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}