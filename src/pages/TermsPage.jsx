import React from 'react';

export const TermsPage = ({ navigate }) => {
    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <button onClick={() => navigate('home')} className="text-sm text-gray-400 hover:text-white mb-8">&larr; Back to Home</button>
                <div className="bg-[#012a30] p-8 rounded-lg prose prose-invert prose-p:text-gray-300 prose-headings:text-brand-light">
                    <h1>Terms of Service</h1>
                    <p>Last updated: August 28, 2025</p>
                    <p>Please read these terms and conditions carefully before using Our Service.</p>
                    
                    <h2>Acknowledgment</h2>
                    <p>These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>

                    <h2>Placing Orders for Goods</h2>
                    <p>By placing an Order for Goods through the Service, You warrant that You are legally capable of entering into binding contracts. We reserve the right to refuse or cancel Your Order at any time for certain reasons including but not limited to: Goods availability, errors in the description or prices for Goods, errors in Your Order.</p>
                    
                    <h2>Contact Us</h2>
                    <p>If you have any questions about these Terms, You can contact us by email: contact@astraan.com</p>
                </div>
            </div>
        </div>
    );
};