import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-primary transition-colors">
            Tech Insights
          </Link>
          
          <div className="flex items-center gap-8">
            <Link href="/posts" className="text-gray-700 hover:text-primary transition-colors font-medium">
              Posts
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-primary transition-colors font-medium">
              Categories
            </Link>
            <Link href="/authors" className="text-gray-700 hover:text-primary transition-colors font-medium">
              Authors
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}