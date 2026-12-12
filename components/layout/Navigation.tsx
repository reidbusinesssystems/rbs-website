export default function Navigation() {
    return (
      <header className="sticky top-0 bg-white border-b border-gray-200">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">
  
        <div className="flex items-center">
  <img
    src="/rbs-logo.png"
    alt="Reid Business Solutions"
    className="h-40 w-auto"
  />


<div>
  <p className="text-sm text-gray-500">
    Business First. Technology Enabled.
  </p>
</div>

</div>
  
          <ul className="hidden lg:flex items-center gap-10 text-slate-700">
  
            <li className="hover:text-slate-900 cursor-pointer">
              <a href="#who-we-help">
                Who We Help
              </a>
            </li>
  
            <li className="hover:text-slate-900 cursor-pointer">
              <a href="#what-we-build">
                What We Build
              </a>
            </li>
  
            <li className="hover:text-slate-900 cursor-pointer">
              <a href="#showroom">
                The Showroom
              </a>
            </li>
  
            <li className="hover:text-slate-900 cursor-pointer">
              <a href="#insights">
                Insights
              </a>
            </li>
  
            <li className="hover:text-slate-900 cursor-pointer">
              <a href="#contact">
                Let's Talk
              </a>
            </li>
  
          </ul>
  
        </nav>
      </header>
    );
  }