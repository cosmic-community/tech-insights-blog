import { Author } from '@/types'
import Link from 'next/link'

interface AuthorCardProps {
  author: Author;
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const profilePhoto = author.metadata?.profile_photo

  return (
    <Link href={`/authors/${author.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow h-full text-center">
        {profilePhoto && (
          <div className="mb-4">
            <img
              src={`${profilePhoto.imgix_url}?w=320&h=320&fit=crop&auto=format,compress`}
              alt={author.metadata?.name || author.title}
              width={160}
              height={160}
              className="rounded-full mx-auto"
            />
          </div>
        )}
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
          {author.metadata?.name || author.title}
        </h3>
        {author.metadata?.bio && (
          <p className="text-gray-600 mb-4">
            {author.metadata.bio.length > 120 
              ? `${author.metadata.bio.substring(0, 120)}...` 
              : author.metadata.bio}
          </p>
        )}
        
        {/* Social Links */}
        <div className="flex justify-center gap-3 mt-4">
          {author.metadata?.twitter && (
            <span className="text-sm text-gray-500">Twitter</span>
          )}
          {author.metadata?.linkedin && (
            <span className="text-sm text-gray-500">LinkedIn</span>
          )}
          {author.metadata?.github && (
            <span className="text-sm text-gray-500">GitHub</span>
          )}
        </div>
      </div>
    </Link>
  )
}