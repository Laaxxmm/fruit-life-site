"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Truck,
  ShieldCheck,
  Headphones,
  Leaf,
  Users,
  Lightbulb,
  Recycle,
  Sprout,
  CircleHelp,
  Edit,
  CircleArrowLeft,
  TriangleAlert,
  MessageCircleQuestion,
  Factory,
  Droplets,
  Cone,
  Award,
  Target,
  Handshake,
  TreeDeciduous,
} from "lucide-react";

// Floating Shape Component
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl mix-blend-multiply animate-pulse"
      style={{ x: 0, y: 0 }}
      animate={{
        x: [0, 20, 0, -20, 0],
        y: [0, -10, 0, 10, 0],
        scale: [1, 1.1, 1, 0.9, 1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "easeInOut",
      }}
    />
  );
};

// Our Story Section Component
const OurStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-Foreground text-[clamp(1.75rem,5vw,3.5rem)] font-Lexend font-bold mb-8">Our Story</h2>
        <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
          Fruit Life began with a simple idea: to bring the freshest, most delicious organic fruits directly to your doorstep. Founded by a group of passionate farmers and health enthusiasts, we saw a need for convenient access to high-quality, locally sourced produce in Bangalore.
        </p>
        <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed mt-4">
          We started small, partnering with local organic farms committed to sustainable practices. Today, we're proud to offer a wide variety of seasonal fruits, grown with love and delivered with care. Our commitment to quality and customer satisfaction remains at the heart of everything we do.
        </p>
      </div>
    </motion.section>
  );
};

// Our Mission Section Component
const OurMission = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-Muted relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-Foreground text-[clamp(1.75rem,5vw,3.5rem)] font-Lexend font-bold mb-8">Our Mission</h2>
        <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
          Our mission is to empower individuals and families to embrace a healthier lifestyle through convenient access to 100% natural, organic fruits. We strive to support local farmers, promote sustainable agriculture, and reduce our environmental impact.
        </p>
        <ul className="mt-6 space-y-4">
          <li className="flex items-center">
            <Target className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Provide the highest quality organic fruits.</span>
          </li>
          <li className="flex items-center">
            <Handshake className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Support local farmers and sustainable practices.</span>
          </li>
          <li className="flex items-center">
            <Leaf className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Promote environmental responsibility.</span>
          </li>
        </ul>
      </div>
    </motion.section>
  );
};

// Our Team Section Component
const OurTeam = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const teamMembers = [
    {
      name: "Priya Sharma",
      title: "CEO",
      imageUrl: "/priya.jpg", // Replace with actual image URLs
    },
    {
      name: "Arjun Patel",
      title: "Head of Operations",
      imageUrl: "/arjun.jpg",
    },
    {
      name: "Meera Reddy",
      title: "Marketing Manager",
      imageUrl: "/meera.jpg",
    },
  ];

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-Foreground text-[clamp(1.75rem,5vw,3.5rem)] font-Lexend font-bold mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-Muted rounded-2xl shadow-xl shadow-gray-300/50 p-6">
              <Image
                src={member.imageUrl}
                alt={member.name}
                width={500}
                height={500}
                className="rounded-full object-cover w-full h-64 mb-4"
              />
              <h3 className="text-Foreground text-[clamp(1.5rem,3vw,2rem)] font-Lexend font-semibold">{member.name}</h3>
              <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">{member.title}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Our Values Section Component
const OurValues = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 bg-Muted relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-Foreground text-[clamp(1.75rem,5vw,3.5rem)] font-Lexend font-bold mb-8">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-Foreground text-[clamp(1.5rem,3vw,2rem)] font-Lexend font-semibold mb-4">Quality</h3>
            <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
              We are committed to providing the highest quality organic fruits, carefully selected and delivered fresh to your door.
            </p>
          </div>
          <div>
            <h3 className="text-Foreground text-[clamp(1.5rem,3vw,2rem)] font-Lexend font-semibold mb-4">Sustainability</h3>
            <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
              We prioritize sustainable farming practices and work closely with local farmers to minimize our environmental impact.
            </p>
          </div>
          <div>
            <h3 className="text-Foreground text-[clamp(1.5rem,3vw,2rem)] font-Lexend font-semibold mb-4">Health</h3>
            <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
              We believe in the power of organic fruits to promote health and well-being, and we are dedicated to making healthy choices accessible to everyone.
            </p>
          </div>
          <div>
            <h3 className="text-Foreground text-[clamp(1.5rem,3vw,2rem)] font-Lexend font-semibold mb-4">Community</h3>
            <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
              We are proud to be a part of the Bangalore community and are committed to supporting local farmers and organizations.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

// Sustainability Section Component
const Sustainability = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.section
      ref={ref}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? "translateY(0)" : "translateY(50px)",
        transition: "all 1s cubic-bezier(0.17, 0.55, 0.55, 1) 0.5s",
      }}
    >
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-Foreground text-[clamp(1.75rem,5vw,3.5rem)] font-Lexend font-bold mb-8">Sustainability</h2>
        <p className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter leading-relaxed">
          At Fruit Life, we are deeply committed to environmental sustainability. We believe that healthy fruits come from a healthy planet.
        </p>
        <ul className="mt-6 space-y-4">
          <li className="flex items-center">
            <Recycle className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Reducing waste through eco-friendly packaging.</span>
          </li>
          <li className="flex items-center">
            <TreeDeciduous className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Supporting organic farming practices that protect our soil and water.</span>
          </li>
          <li className="flex items-center">
            <Truck className="w-6 h-6 text-Primary mr-2" />
            <span className="text-Foreground text-[clamp(1rem,2vw,1.25rem)] font-Inter">Optimizing delivery routes to minimize carbon emissions.</span>
          </li>
        </ul>
      </div>
    </motion.section>
  );
};

// Main Page Component
const Page = () => {
  return (
    <main className="bg-Background text-Foreground">
      <OurStory />
      <OurMission />
      <OurTeam />
      <OurValues />
      <Sustainability />
    </main>
  );
};

export default Page;