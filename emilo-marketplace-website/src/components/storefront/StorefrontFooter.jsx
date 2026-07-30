import { Sparkles } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export const StorefrontFooter = ({ storeData }) => {
  const brandName = storeData.name || 'GiftingLab';
  const primaryColor = storeData.primaryColor || '#6B46C1';

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              {storeData.logo ? (
                <img src={storeData.logo} alt="Store Logo" className="h-8 w-auto object-contain rounded" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: primaryColor }}>
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-xl text-gray-900">{brandName}</span>
                </div>
              )}
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Find, personalize, and send meaningful gifts in a few simple steps. The ultimate destination for all your gifting needs.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Marketplace</h3>
            <ul className="space-y-4">
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">About us</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Browse gifts</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Post a listing</Link></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Support</h3>
            <ul className="space-y-4">
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Help Center</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Contact us</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Delivery information</Link></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-4">
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Terms of Service</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-brand-primary transition-colors text-sm">Refund Policy</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link to="#" className="hover:text-brand-primary transition-colors">Terms</Link>
            <Link to="#" className="hover:text-brand-primary transition-colors">Privacy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
