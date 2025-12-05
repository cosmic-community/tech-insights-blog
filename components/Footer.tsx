export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tech Insights</h3>
            <p className="text-gray-600">
              Exploring the latest in AI, cloud computing, and modern web development.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/posts" className="text-gray-600 hover:text-primary transition-colors">
                  All Posts
                </a>
              </li>
              <li>
                <a href="/categories" className="text-gray-600 hover:text-primary transition-colors">
                  Categories
                </a>
              </li>
              <li>
                <a href="/authors" className="text-gray-600 hover:text-primary transition-colors">
                  Authors
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Powered By</h3>
            <p className="text-gray-600">
              Built with <a href="https://www.cosmicjs.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark transition-colors">Cosmic</a> headless CMS
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p>&copy; {currentYear} Tech Insights. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}