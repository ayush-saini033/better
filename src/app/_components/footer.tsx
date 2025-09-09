import { HomeIcon } from "lucide-react";
import React from "react";
import { FaHome } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 py-12 text-sm text-gray-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">Better</h2>
          <p className="mb-6">
            Better is a family of companies serving all your homeownership
            needs.
          </p>
          <div className="space-y-4">
            <div>
              <span className="font-semibold text-green-800">Better</span>{" "}
              Mortgage
              <p className="text-sm text-gray-600">
                Apply 100% online, with expert customer support.
              </p>
            </div>
            <div>
              <span className="font-semibold text-green-800">Better</span> Real
              Estate
              <p className="text-sm text-gray-600">
                Connect with a local Better Real Estate Partner Agent.
              </p>
            </div>
            <div>
              <span className="font-semibold text-green-800">Better</span> Cover
              <p className="text-sm text-gray-600">
                Save on insurance coverage for home, auto, life, and more.
              </p>
            </div>
            <div>
              <span className="font-semibold text-green-800">Better</span>{" "}
              Inspect
              <p className="text-sm text-gray-600">
                24-hour turnarounds and 100-day inspection guarantee.
              </p>
            </div>
            <div>
              <span className="font-semibold text-green-800">Better</span>{" "}
              Settlement Services
              <p className="text-sm text-gray-600">
                Transparent title rates all in one convenient place.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Resources</h3>
          <ul className="space-y-2">
            <li>Home affordability calculator</li>
            <li>Mortgage calculator</li>
            <li>Free mortgage calculator</li>
            <li>Mortgage calculator with taxes</li>
            <li>Mortgage calculator with PMI</li>
            <li>Rent vs buy calculator</li>
            <li>HELOC payment calculator</li>
            <li>HELOC vs cash-out refinance calculator</li>
            <li>Buy a home</li>
            <li>Sell a home</li>
            <li>Get home inspection</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2">
            <li>About Us</li>
            <li>Careers</li>
            <li>Media</li>
            <li>Partner With Us</li>
            <li>Learning center</li>
            <li>FAQs</li>
            <li className="font-semibold">Investor Relations</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 mb-6">
            <li>hello@better.com</li>
            <li>415–523–8837</li>
            <li>FAQ</li>
            <li>Glossary</li>
          </ul>

          <h3 className="font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            <li>NMLS Consumer Access</li>
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>Disclosures & Licensing</li>
            <li>Affiliated Business</li>
            <li>Browser Disclaimer</li>
          </ul>

          {/* Compliance icons */}
          <div className="flex gap-4 mt-6">
            <HomeIcon/>
            <FaHome className="text-[25px]"/>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
