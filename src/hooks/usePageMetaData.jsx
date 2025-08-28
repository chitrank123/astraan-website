import { useEffect } from 'react';

// This custom hook updates the page title and meta description
export const usePageMetadata = (view) => {
    useEffect(() => {
        let title = 'ASTRAAN - Rebel Vibes.';
        let description = 'Unconventional essentials. ASTRAAN is a canvas for your narrative, crafted with disciplined design and a rebellious spirit.';

        switch (view.page) {
            case 'productDetail':
                title = `ASTRAAN - ${view.data.name}`;
                description = view.data.description;
                break;
            case 'all-products':
                title = 'ASTRAAN - Collections';
                description = 'Explore the full collection of ASTRAAN tees and hoodies.';
                break;
            case 'account':
                title = 'ASTRAAN - My Account';
                description = 'Manage your profile, orders, and wishlist.';
                break;
            case 'login':
                title = 'ASTRAAN - Login';
                break;
            case 'register':
                title = 'ASTRAAN - Register';
                break;
            case 'search':
                title = `ASTRAAN - Search for "${view.data}"`;
                break;
        }

        document.title = title;

        // Update or create the meta description tag
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.setAttribute('name', 'description');
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', description);

    }, [view]); // Rerun this effect whenever the view changes
};