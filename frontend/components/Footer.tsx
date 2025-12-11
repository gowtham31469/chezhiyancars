
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">
              <span className="text-primary">Chezhiyan</span>
              <span className="text-accent"> Cars</span>
            </h3>
            <p className="text-gray-400">Your one-stop destination for buying and selling quality pre-owned cars.</p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg></a>
              <a href="#" className="text-gray-400 hover:text-white"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg></a>
              <a href="#" className="text-gray-400 hover:text-white"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.148 2 12.315 2zm-2.013 1.891c-1.002.046-1.597.2-2.024.368a3.076 3.076 0 00-1.087.676c-.45.45-.636 1.018-.676 1.087-.168.427-.322 1.022-.368 2.024-.046 1.002-.06 1.346-.06 3.522s.014 2.52.06 3.522c.046 1.002.2 1.597.368 2.024a3.076 3.076 0 00.676 1.087c.45.45 1.018.636 1.087.676.427.168 1.022.322 2.024.368 1.002.046 1.346.06 3.522.06s2.52-.014 3.522-.06c1.002-.046 1.597-.2 2.024-.368a3.076 3.076 0 001.087-.676c.45-.45.636-1.018.676-1.087.168-.427.322-1.022.368-2.024.046-1.002.06-1.346.06-3.522s-.014-2.52-.06-3.522c-.046-1.002-.2-1.597-.368-2.024a3.076 3.076 0 00-.676-1.087c-.45-.45-1.018-.636-1.087-.676-.427-.168-1.022-.322-2.024-.368C14.836 3.905 14.492 3.89 12.315 3.89h.001zm-1.816 2.434a6.602 6.602 0 100 13.204 6.602 6.602 0 000-13.204zm-4.78 6.602a4.78 4.78 0 119.558 0 4.78 4.78 0 01-9.558 0z" clipRule="evenodd"></path></svg></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Buy Cars</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sell Cars</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Auto Lane, Car City, 400001</li>
              <li>contact@chezhiyancars.com</li>
              <li>+91 98765 43210</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter for the latest deals and updates.</p>
            <form className="flex">
              <input type="email" placeholder="Your Email" className="w-full px-4 py-2 rounded-l-md text-gray-800 focus:outline-none" />
              <button type="submit" className="bg-accent text-white px-4 py-2 rounded-r-md font-semibold hover:bg-orange-600 transition-colors">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Chezhiyan Cars. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
