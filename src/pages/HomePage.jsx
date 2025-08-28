import React, { useState, useEffect, useRef } from 'react';
import { Icons } from '../assets/icons';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useProducts } from '../hooks/useProducts'; // Import the new hook

export const HomePage = ({ navigate }) => {
  // Fetch products from Firestore instead of using a hard-coded array
  const { products, loading, error } = useProducts();

  const HeroSection = () => (
    <section className="relative h-screen flex items-center justify-center text-left text-white overflow-hidden bg-gradient-to-br from-[#0d0101] via-[#01333A] to-[#A89F82]">
      <div className="absolute inset-0">
        <img src="https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Astraan fashion model" className="w-full h-full object-cover opacity-20"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-5xl md:text-9xl font-extrabold tracking-tighter uppercase text-white animate-bounce-slow">
            Rebel <span className="text-[#A89F82] block">Vibes.</span>
          </h2>
          <p className="mt-6 max-w-lg text-xl text-gray-200 font-medium leading-snug animate-slide-up">
            ASTRAAN is your vibe check. Edgy, bold, and crafted to disrupt. Wear your story with unapologetic swagger.
          </p>
          <a href="#top-products" className="group mt-10 inline-flex items-center bg-[#A89F82] text-[#0d0101] font-bold py-4 px-12 rounded-full hover:bg-[#ffffff] transition-all transform hover:scale-110 duration-500 shadow-lg hover:shadow-[#A89F82]/50">
            Drop It Like It’s Hot <Icons.ArrowRight />
          </a>
        </div>
      </div>
    </section>
  );

  const TopProductsSection = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    useEffect(() => {
      if (products.length === 0) return;
      const interval = setInterval(() => {
        setCurrentIndex(prevIndex => (prevIndex === products.length - 1 ? 0 : prevIndex + 1));
      }, 4000);
      return () => clearInterval(interval);
    }, [products]);

    if (loading) return <div className="text-center py-24">Loading Top Picks...</div>;
    if (error) return <div className="text-center py-24 text-red-400">{error}</div>;

    return (
      <section id="top-products" className="py-24 bg-[#0d0101] overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold tracking-tighter text-[#A89F82] animate-pulse">Hottest Drops</h2>
            <p className="text-gray-300 mt-3 text-lg font-medium">The freshest picks from our rebellious lineup.</p>
          </div>
          <div className="relative w-full overflow-hidden">
            <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}>
              {[...products, ...products.slice(0, 3)].map((product, index) => (
                <div key={`${product.id}-${index}`} className="w-full md:w-1/3 flex-shrink-0 px-4">
                  <div className="group relative overflow-hidden rounded-2xl bg-[#01333A]/30 shadow-lg hover:shadow-[#A89F82]/50 transition-all duration-700 hover:scale-105 hover:rotate-2">
                    <img src={product.gallery[0]} alt={product.name} className="w-full h-96 object-cover"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0101]/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-6">
                      <h3 className="text-2xl font-extrabold text-white tracking-tight">{product.name}</h3>
                      <p className="text-[#A89F82] mt-1 font-bold">{product.price}</p>
                      <button onClick={() => navigate('productDetail', product)} className="mt-3 text-sm text-white font-semibold group-hover:underline hover:text-[#A89F82] transition-colors">Cop Now</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  const AllProductsSection = () => {
    const [sectionRef, sectionVisible] = useScrollAnimation();
    if (loading) return <div className="text-center py-24">Loading Collection...</div>;
    if (error) return <div className="text-center py-24 text-red-400">{error}</div>;

    return (
      <section id="all-products" ref={sectionRef} className={`py-24 bg-gradient-to-b from-[#0d0101] to-[#01333A] transition-all duration-1000 ${sectionVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold tracking-tighter text-[#A89F82] animate-pulse">Full Collection</h2>
            <p className="text-gray-300 mt-3 text-lg font-medium">Dive into the chaos of our complete lineup.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group relative overflow-hidden rounded-2xl aspect-[3/4] shadow-lg hover:shadow-[#A89F82]/50 transition-all duration-700 hover:scale-105 hover:rotate-3">
                <img src={product.gallery[0]} alt={product.name} className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0101]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">{product.name}</h3>
                  <p className="mt-1 text-lg text-[#A89F82] font-bold">{product.price}</p>
                  <button onClick={() => navigate('productDetail', product)} className="mt-3 text-sm text-white font-semibold group-hover:underline hover:text-[#A89F82] transition-colors">Check It Out</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const StorySection = () => {
    const [storyRef, storyVisible] = useScrollAnimation();
    return (
      <section id="story" className="bg-[#01333A] py-24">
        <div ref={storyRef} className={`container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl transition-all duration-1000 ${storyVisible ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-5xl font-extrabold tracking-tighter text-[#A89F82] animate-pulse">Three Rebels. One Mission.</h2>
          <p className="text-gray-200 mt-6 text-lg font-medium leading-relaxed">ASTRAAN is the spark from three friends sick of boring fits. We ditched fast fashion’s noise and old-school stiffness to craft gear that screams YOU. Bold. Raw. Unfiltered.</p>
          <a href="#top-products" className="group mt-10 inline-flex items-center bg-[#A89F82] text-[#0d0101] font-bold py-3 px-10 rounded-full hover:bg-[#ffffff] transition-all transform hover:scale-105 duration-300 shadow-lg hover:shadow-[#A89F82]/50">
            Join the Rebellion <Icons.ArrowRight />
          </a>
        </div>
      </section>
    );
  };

  return (
    <div className="font-sans">
      <HeroSection />
      <TopProductsSection />
      <AllProductsSection />
      <StorySection />
    </div>
  );
};