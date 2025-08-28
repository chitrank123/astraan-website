import React from 'react';

export const PrivacyPolicyPage = ({ navigate }) => {
    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <button onClick={() => navigate('home')} className="text-sm text-gray-400 hover:text-white mb-8">&larr; Back to Home</button>
                <div className="bg-[#012a30] p-8 rounded-lg prose prose-invert prose-p:text-gray-300 prose-headings:text-brand-light">
                    <h1>Privacy Policy</h1>
                    <p>Last updated: August 28, 2025</p>
                    <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
                    
                    <h2>Collecting and Using Your Personal Data</h2>
                    <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to: Email address, First name and last name, Phone number, Address, State, Province, ZIP/Postal code, City.</p>

                    <h2>Use of Your Personal Data</h2>
                    <p>The Company may use Personal Data for the following purposes: to provide and maintain our Service, to manage Your Account, for the performance of a contract, to contact You, to provide You with news and general information, to manage Your requests.</p>
                    
                    <h2>Contact Us</h2>
                    <p>If you have any questions about this Privacy Policy, You can contact us by email: contact@astraan.com</p>
                </div>
            </div>
        </div>
    );
};