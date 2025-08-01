import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-royal-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-royal-accent">TechVault</span>
          </h1>
          <p className="font-body text-blue-100 text-xl max-w-3xl mx-auto">
            Your trusted partner in premium gaming and technology equipment since 2020
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold text-text-primary mb-6">
                Our Story
              </h2>
              <div className="space-y-4 font-body text-text-secondary text-lg leading-relaxed">
                <p>
                  Founded in 2020 in the heart of Mohali, TechVault began as a passion project by tech enthusiasts 
                  who understood the need for premium gaming and technology equipment in India.
                </p>
                <p>
                  What started as a small venture has grown into one of the most trusted names in gaming hardware, 
                  serving thousands of customers across the country with authentic, high-quality products.
                </p>
                <p>
                  Today, we continue to push boundaries, bringing the latest innovations in gaming technology 
                  directly to your doorstep, backed by unmatched customer service and technical expertise.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop"
                alt="TechVault Store"
                className="rounded-xl shadow-xl"
              />
              <div className="absolute inset-0 bg-royal-gradient opacity-10 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-light-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card-royal p-8">
              <div className="w-16 h-16 bg-royal-gradient rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary mb-4">Our Mission</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                To democratize access to premium gaming and technology equipment, empowering every gamer and tech 
                enthusiast to achieve their full potential with the best tools available.
              </p>
            </div>
            <div className="card-royal p-8">
              <div className="w-16 h-16 bg-royal-gradient rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-bold text-text-primary mb-4">Our Vision</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                To become India's leading destination for gaming and tech equipment, known for authenticity, 
                innovation, and exceptional customer experience that exceeds expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Our <span className="text-royal-accent">Values</span>
            </h2>
            <p className="font-body text-text-secondary text-xl max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Authenticity</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                We guarantee 100% authentic products from authorized distributors and manufacturers.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Value</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Competitive pricing without compromising on quality or service excellence.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-royal-gradient rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-display text-2xl font-semibold text-text-primary mb-4">Community</h3>
              <p className="font-body text-text-secondary leading-relaxed">
                Building a strong community of gamers and tech enthusiasts through support and engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-light-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Meet Our <span className="text-royal-purple">Team</span>
            </h2>
            <p className="font-body text-text-secondary text-xl max-w-2xl mx-auto">
              The passionate individuals behind TechVault's success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-royal p-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                alt="CEO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">Arjun Sharma</h3>
              <p className="font-body text-royal-primary font-medium mb-2">CEO & Founder</p>
              <p className="font-body text-text-secondary text-sm">
                Gaming enthusiast with 10+ years in tech industry
              </p>
            </div>
            <div className="card-royal p-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
                alt="CTO"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">Priya Patel</h3>
              <p className="font-body text-royal-primary font-medium mb-2">CTO</p>
              <p className="font-body text-text-secondary text-sm">
                Tech expert specializing in gaming hardware optimization
              </p>
            </div>
            <div className="card-royal p-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                alt="Head of Sales"
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">Rohit Singh</h3>
              <p className="font-body text-royal-primary font-medium mb-2">Head of Sales</p>
              <p className="font-body text-text-secondary text-sm">
                Customer experience specialist with passion for gaming
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-royal-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">50K+</div>
              <div className="font-body text-blue-100 text-lg">Happy Customers</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">1000+</div>
              <div className="font-body text-blue-100 text-lg">Products</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">4+</div>
              <div className="font-body text-blue-100 text-lg">Years Experience</div>
            </div>
            <div className="text-white">
              <div className="font-display text-4xl md:text-5xl font-bold mb-2">99%</div>
              <div className="font-body text-blue-100 text-lg">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
