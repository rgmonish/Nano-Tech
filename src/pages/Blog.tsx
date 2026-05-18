import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Why Spring is the Best Time for Roof Maintenance",
      excerpt: "The changing weather patterns of the Pacific Northwest demand attention. Learn why April and May are critical months for your roof's health.",
      date: "April 20, 2026",
      readTime: "5 min read",
      category: "Maintenance"
    },
    {
      id: 2,
      title: "The Science of Nano-Tech: Beyond the Surface",
      excerpt: "Delve into the molecular biology of building materials and how our synthetic coatings create permanent bonds that traditional sealers can't match.",
      date: "April 15, 2026",
      readTime: "8 min read",
      category: "Innovation"
    },
    {
      id: 3,
      title: "Save $11,000 on Your Next Roof Project",
      excerpt: "Comparing the numbers: Why rejuvenation is disrupting the traditional roofing industry and how homeowners are saving thousands.",
      date: "April 08, 2026",
      readTime: "4 min read",
      category: "Finance"
    }
  ];

  return (
    <div className="py-24 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
      <header className="mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-normal mb-8 tracking-tighter"
        >
          Insights & Innovation
        </motion.h1>
        <p className="text-xl text-gray-400 max-w-2xl">
          Exploring the future of surface protection, property maintenance, and molecular engineering.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="aspect-[4/5] liquid-glass border border-white/10 rounded-3xl p-8 mb-6 flex flex-col justify-between hover:border-white/30 transition-all duration-500 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8">
                 <span className="text-[10px] font-mono tracking-widest text-gray-500 bg-white/5 py-1 px-2 rounded">{post.category}</span>
              </div>
              
              <div>
                <div className="w-12 h-0.5 bg-white mb-6 group-hover:w-24 transition-all duration-500"></div>
                <h2 className="text-2xl font-medium mb-4 group-hover:text-gray-300 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-400 text-sm line-clamp-3 mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono tracking-tighter text-gray-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
