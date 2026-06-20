const Footer = () => {
    return (
      <footer className="bg-gradient-to-r from-gray-900 via-[#064e3b] to-gray-900 text-white pt-16 pb-8 mt-16 print:hidden border-t border-white/10 shadow-[0_-15px_40px_-15px_rgba(0,0,0,0.5)]">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-3xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-orange-300 tracking-tight">SHIVAM KSK</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner in modern agriculture. We provide the highest quality premium fertilizers and agro-chemicals to maximize your yield.
            </p>
            <div className="inline-block bg-white/10 px-4 py-2 rounded-lg border border-white/5 mt-4">
              <p className="text-orange-300 text-xs font-bold tracking-widest uppercase mb-1">Proprietor</p>
              <p className="text-white text-sm font-bold tracking-wide">Srinivas Kaleshe</p>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 text-orange-400 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300 font-medium">
              <li><a href="/" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Home</a></li>
              <li><a href="/products" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Products</a></li>
              <li><a href="/about" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> About Us</a></li>
              <li><a href="/contact" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 text-orange-400 tracking-wide">Customer Service</h4>
            <ul className="space-y-3 text-sm text-gray-300 font-medium">
              <li><a href="/faq" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> FAQ</a></li>
              <li><a href="/shipping" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Shipping & Returns</a></li>
              <li><a href="/privacy" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-white hover:translate-x-2 transition-all inline-block flex items-center gap-2"><span className="text-orange-500">→</span> Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-6 text-orange-400 tracking-wide">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-center gap-3">
                <span className="bg-white/10 p-2 rounded-full text-orange-400">📧</span>
                <span className="font-medium hover:text-white transition-colors cursor-pointer">shivamksk@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="bg-white/10 p-2 rounded-full text-orange-400">📞</span>
                <span className="font-medium hover:text-white transition-colors cursor-pointer">+91 9175025834</span>
              </li>
              <li className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                <span className="bg-white/10 p-2 rounded-full text-orange-400">🏢</span>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">GSTIN</span>
                  <span className="font-bold text-white tracking-widest">27ABCDE1234F1Z5</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 font-medium">
          <p>&copy; {new Date().getFullYear()} Shivam KSK Fertilizer Shop.</p>
          <p className="mt-2 md:mt-0"></p>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  
