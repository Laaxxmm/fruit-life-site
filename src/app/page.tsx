"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  MessageCircle,
  Star,
  CircleArrowRight,
  Sprout,
  CircleHelp,
  Edit,
  TriangleAlert,
  MessageCircleQuestion,
  Factory,
  Droplets,
  Cone,
} from "lucide-react";

// ====================================================================================================
// SUB-COMPONENTS
// ====================================================================================================

// Floating Shape Component
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-24 h-24 bg-primary rounded-full blur-3xl opacity-50"
      style={{ x: 50, y: 50 }}
      animate={{
        x: [50, -50, 50],
        y: [50, -50, 50],
        rotate: [0, 360, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "loop",
        ease: "linear",
      }}
    />
  );
};

// Hero Section Component
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section className="relative py-24 md:py-32 bg-black text-white overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 relative">
        <motion.div
          ref={ref}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h1 className="text-[clamp(3rem, 8vw, 6rem)] font-lexend font-bold leading-tight mb-6">
            100% Natural. <br />
            Organic Fruits. <br />
            Delivered Fresh.
          </h1>
          <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter mb-8">
            Experience the taste of nature with our handpicked, organic fruits. Grown with love and delivered fresh to your doorstep.
          </p>
          <div className="flex space-x-4">
            <Link href="/shop" className="bg-primary text-black font-bold py-3 px-6 rounded-2xl hover:scale-105 transition-transform duration-300">
              Shop Now <ArrowRight className="inline-block ml-2" size={20} />
            </Link>
            <Link href="/learn-more" className="text-white border border-white py-3 px-6 rounded-2xl hover:bg-white hover:text-black transition-colors duration-300">
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Why Fruit Life Section Component
const WhyFruitLifeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const features = [
    { icon: Leaf, title: "100% Organic", description: "Grown without pesticides or harmful chemicals." },
    { icon: Truck, title: "Fresh Delivery", description: "Delivered straight from the farm to your door." },
    { icon: ShieldCheck, title: "Quality Assured", description: "Premium quality fruits you can trust." },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-muted text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold text-center mb-12">
            Why Choose Fruit Life?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div key={index} className="p-6 bg-black rounded-2xl shadow-xl shadow-gray-300/50 hover:scale-105 transition-transform duration-300" variants={itemVariants}>
                <div className="flex items-center mb-4">
                  <feature.icon className="text-primary mr-3" size={32} />
                  <h3 className="text-[clamp(1.5rem, 3vw, 2rem)] font-lexend font-semibold">{feature.title}</h3>
                </div>
                <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Featured Fruits Section Component
const FeaturedFruitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const fruits = [
    { name: "Strawberry", image: "/strawberry.png", description: "Sweet and juicy strawberries, perfect for snacking." },
    { name: "Blueberry", image: "/blueberry.png", description: "Antioxidant-rich blueberries, a healthy and delicious treat." },
    { name: "Mango", image: "/mango.png", description: "Tropical mangoes, bursting with flavor and vitamins." },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold text-center mb-12">
            Featured Fruits
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fruits.map((fruit, index) => (
              <motion.div key={index} className="p-6 bg-muted rounded-2xl shadow-xl shadow-gray-300/50 hover:scale-105 transition-transform duration-300" variants={itemVariants}>
                <Image src={fruit.image} alt={fruit.name} width={500} height={300} className="rounded-2xl mb-4" style={{ width: '100%', height: 'auto' }} />
                <h3 className="text-[clamp(1.5rem, 3vw, 2rem)] font-lexend font-semibold mb-2">{fruit.name}</h3>
                <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter">{fruit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Testimonials Section Component
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const testimonials = [
    {
      name: "Priya Sharma",
      text: "Fruit Life has transformed my family's diet! The fruits are so fresh and delicious, and I love that they're organic.",
      rating: 5,
    },
    {
      name: "Rahul Verma",
      text: "I'm so impressed with the quality and taste of the fruits. The delivery is always on time, and the customer service is excellent.",
      rating: 4,
    },
    {
      name: "Anjali Patel",
      text: "As a health-conscious individual, I'm thrilled to have found Fruit Life. Their commitment to organic farming is truly commendable.",
      rating: 5,
    },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-muted text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} className="p-6 bg-black rounded-2xl shadow-xl shadow-gray-300/50 hover:scale-105 transition-transform duration-300" variants={itemVariants}>
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-secondary mr-1" size={20} />
                  ))}
                </div>
                <p className="text-[clamp(1rem, 2vw, 1.25rem)] font-inter italic mb-2">{testimonial.text}</p>
                <p className="text-[clamp(0.875rem, 1.5vw, 1rem)] font-inter font-bold">- {testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// CTA Section Component
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section className="relative py-24 md:py-32 bg-black text-white overflow-hidden">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-20 relative">
        <motion.div
          ref={ref}
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center"
        >
          <h2 className="text-[clamp(2rem, 5vw, 3.5rem)] font-lexend font-bold mb-8">
            Ready to Experience the Fruit Life Difference?
          </h2>
          <Link href="/shop" className="bg-primary text-black font-bold py-3 px-6 rounded-2xl hover:scale-105 transition-transform duration-300">
            Shop Now <ArrowRight className="inline-block ml-2" size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// ====================================================================================================
// MAIN PAGE COMPONENT
// ====================================================================================================

const Page = () => {
  return (
    <main className="bg-black text-white">
      <HeroSection />
      <WhyFruitLifeSection />
      <FeaturedFruitsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
};

export default Page;