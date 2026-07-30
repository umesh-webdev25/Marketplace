import { Gift } from 'lucide-react';
import { FaXTwitter, FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa6';

export const Footer = () => {
  const footerLinks = {
    Company: ['About', 'Careers', 'Blog', 'Contact'],
    Resources: ['Documentation', 'Help Center', 'Community', 'Webinars'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
    Product: ['Features', 'Integrations', 'Pricing', 'Changelog'],
    Solutions: ['Products', 'Rentals', 'Services', 'Classifieds']
  };

  return (
    <footer className="bg-brand-dark pt-24 pb-12 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12 mb-20">
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2 mb-6" data-cursor="open">
              <img src="/EMILO-LOGO-WEB-RGB-PNG.png" alt="eMILO Logo" className="h-20 w-auto object-contain" />
            </div>
            <p className="text-gray-400 mb-8 max-w-sm text-lg">
              The premium SaaS platform to build, launch, and scale your dream gifting experience without coding.
            </p>
            
            <div className="mb-8">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">Subscribe to our newsletter</h4>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-3 w-full focus:outline-none focus:border-brand-primary transition-colors text-white"
                />
                <button className="bg-brand-primary text-white px-6 py-3 rounded-full font-medium hover:bg-brand-primaryHover transition-colors shrink-0">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              {[FaXTwitter, FaLinkedin, FaGithub, FaInstagram].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-primary transition-colors text-gray-400 hover:text-white" data-cursor="open">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-span-1">
              <h4 className="font-bold mb-6 text-lg">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-brand-primary transition-colors font-medium">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 font-medium">
            © {new Date().getFullYear()} E-Milo © 2026 - All Rights Reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500">
            <select className="bg-transparent border-none focus:outline-none font-medium cursor-pointer hover:text-white transition-colors">
              <option value="en" className="bg-brand-dark">English (US)</option>
              <option value="es" className="bg-brand-dark">Español</option>
              <option value="fr" className="bg-brand-dark">Français</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
};
