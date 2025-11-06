
function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Left: Brand or Copyright */}
          <p className="text-sm text-center md:text-left">
            © {new Date().getFullYear()} MyBrand. All rights reserved.
          </p>

          {/* Right: Links */}
          <div className="flex space-x-4 mt-3 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;


