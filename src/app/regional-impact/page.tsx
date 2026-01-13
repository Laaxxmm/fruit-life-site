"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  Factory,
  Users,
  Recycle,
  Coins,
  HeartHandshake,
  CircleArrowRight,
  MapPin,
  Farmer,
  Landmark,
  Leaf,
  TreeDeciduous,
  TrendingUp,
} from "lucide-react";

// Floating Shape Component (3D - consider adding react-three/fiber if needed)
const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-24 h-24 bg-secondary rounded-full blur-2xl opacity-50"
      animate={{
        x: [0, 50, 0, -50, 0],
        y: [0, -30, 0, 30, 0],
        rotate: [0, 360],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
};

// Local Farms Section
const LocalFarms = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Supporting Local Farms
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6 flex flex-col items-center text-center"
              variants={variants}
            >
              <Farmer className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Farm Partner {i}</h3>
              <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
                Details about our partnership with Farm {i}, promoting sustainable agriculture.
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Community Programs Section
const CommunityPrograms = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Community Programs
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
          >
            <Users className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
              Health Initiatives
            </h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Providing access to fresh, organic produce to underserved communities.
            </p>
          </motion.div>
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
          >
            <Landmark className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Educational Workshops</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Empowering individuals with knowledge about healthy eating and sustainable living.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Environmental Initiatives Section
const EnvironmentalInitiatives = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Environmental Initiatives
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6 flex flex-col items-center text-center"
            variants={variants}
          >
            <Recycle className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Sustainable Packaging</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Reducing our environmental footprint through eco-friendly packaging solutions.
            </p>
          </motion.div>
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6 flex flex-col items-center text-center"
            variants={variants}
          >
            <Leaf className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Organic Farming Practices</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Promoting soil health and biodiversity through organic farming methods.
            </p>
          </motion.div>
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6 flex flex-col items-center text-center"
            variants={variants}
          >
            <TreeDeciduous className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Reforestation Efforts</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Planting trees to combat climate change and restore natural habitats.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Economic Development Section
const EconomicDevelopment = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Economic Development
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
          >
            <Coins className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Job Creation</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Creating employment opportunities in the organic farming sector.
            </p>
          </motion.div>
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
          >
            <TrendingUp className="text-primary w-12 h-12 mb-4" />
            <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">Supporting Local Economy</h3>
            <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">
              Investing in local businesses and promoting economic growth in the community.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Success Stories Section
const SuccessStories = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  const stories = [
    {
      name: "Priya Sharma",
      location: "Bangalore",
      story:
        "Fruit Life has transformed my family's health. We now enjoy fresh, organic produce every week, and my kids love trying new fruits!",
    },
    {
      name: "Ravi Kumar",
      location: "Bangalore",
      story:
        "I appreciate Fruit Life's commitment to sustainability. Knowing that my purchases support local farmers and eco-friendly practices makes me feel good.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-foreground text-[clamp(2rem,5vw,3.5rem)] font-lexend font-bold mb-8"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Success Stories
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {stories.map((story, index) => (
            <motion.div
              key={index}
              className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
              variants={variants}
            >
              <HeartHandshake className="text-primary w-12 h-12 mb-4" />
              <h3 className="text-foreground text-[clamp(1.5rem,3vw,2rem)] font-lexend font-semibold mb-2">
                {story.name}
              </h3>
              <p className="text-white text-[clamp(1rem,2vw,1.25rem)] font-inter">{story.story}</p>
              <p className="text-white text-[clamp(0.875rem,1.5vw,1rem)] font-inter mt-2">
                <MapPin className="inline-block mr-1" size={16} />
                {story.location}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Page = () => {
  return (
    <div className="bg-black text-white overflow-hidden">
      <FloatingShape />
      <LocalFarms />
      <CommunityPrograms />
      <EnvironmentalInitiatives />
      <EconomicDevelopment />
      <SuccessStories />
    </div>
  );
};

export default Page;