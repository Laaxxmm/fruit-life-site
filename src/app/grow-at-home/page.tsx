"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Sprout, CircleHelp, Lightbulb, Users, MessageSquare } from "lucide-react";

const FloatingShape = () => {
  return (
    <motion.div
      className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-50"
      animate={{
        x: ["-100px", "100px", "-100px"],
        y: ["-50px", "50px", "-50px"],
        rotate: [0, 360, 0],
        scale: [0.8, 1.2, 0.8],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "linear",
      }}
    />
  );
};

const BenefitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-8">
          Benefits of Growing at Home
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <div className="flex items-center space-x-4 mb-4">
              <Sprout className="text-primary w-6 h-6" />
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Fresh & Healthy</h3>
            </div>
            <p className="text-white/70 font-inter">
              Enjoy the freshest, most nutritious fruits and vegetables, free from harmful chemicals.
            </p>
          </motion.div>

          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <CircleHelp className="text-primary w-6 h-6" />
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Know Your Source</h3>
            </div>
            <p className="text-white/70 font-inter">
              Gain complete control over what you eat and how it's grown.
            </p>
          </motion.div>

          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center space-x-4 mb-4">
              <Lightbulb className="text-primary w-6 h-6" />
              <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Sustainable Living</h3>
            </div>
            <p className="text-white/70 font-inter">
              Reduce your carbon footprint and contribute to a healthier planet.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const SeedKitsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-8">
          Explore Our Seed Kits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <Image
              src="/strawberry-kit.jpg"
              alt="Strawberry Seed Kit"
              width={500}
              height={300}
              className="rounded-2xl mb-4"
            />
            <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Strawberry Seed Kit</h3>
            <p className="text-white/70 font-inter">
              Grow your own delicious strawberries at home with our easy-to-use seed kit.
            </p>
            <Link href="#" className="inline-block mt-4 text-primary hover:text-secondary transition-colors duration-300">
              Learn More
            </Link>
          </motion.div>

          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <Image
              src="/tomato-kit.jpg"
              alt="Tomato Seed Kit"
              width={500}
              height={300}
              className="rounded-2xl mb-4"
            />
            <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Tomato Seed Kit</h3>
            <p className="text-white/70 font-inter">
              Enjoy fresh, juicy tomatoes straight from your garden with our premium seed kit.
            </p>
            <Link href="#" className="inline-block mt-4 text-primary hover:text-secondary transition-colors duration-300">
              Learn More
            </Link>
          </motion.div>

          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.4 }}
          >
            <Image
              src="/herb-kit.jpg"
              alt="Herb Seed Kit"
              width={500}
              height={300}
              className="rounded-2xl mb-4"
            />
            <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend">Herb Seed Kit</h3>
            <p className="text-white/70 font-inter">
              Add fresh flavor to your dishes with our selection of organic herb seeds.
            </p>
            <Link href="#" className="inline-block mt-4 text-primary hover:text-secondary transition-colors duration-300">
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const GrowingGuidesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-8">
          Growing Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-4">
              Beginner's Guide to Growing Strawberries
            </h3>
            <p className="text-white/70 font-inter">
              Learn the basics of growing strawberries at home, from planting to harvesting.
            </p>
            <Link href="#" className="inline-block mt-4 text-primary hover:text-secondary transition-colors duration-300">
              Read More
            </Link>
          </motion.div>

          <motion.div
            className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white text-[clamp(1.5rem,3vw,2rem)] font-lexend mb-4">
              Tips for Growing Organic Tomatoes
            </h3>
            <p className="text-white/70 font-inter">
              Discover expert tips and techniques for growing healthy, organic tomatoes in your garden.
            </p>
            <Link href="#" className="inline-block mt-4 text-primary hover:text-secondary transition-colors duration-300">
              Read More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ExpertAdviceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-8">
          Expert Advice
        </h2>
        <motion.div
          className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <p className="text-white/70 font-inter mb-4">
            "Growing your own fruits and vegetables is a rewarding experience that connects you with nature and
            provides fresh, healthy food for your family."
          </p>
          <p className="text-white/70 font-inter">- Dr. Green, Horticultural Expert</p>
        </motion.div>
      </div>
    </section>
  );
};

const CommunityForumSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-muted">
      <FloatingShape />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <h2 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-lexend mb-8">
          Join Our Community Forum
        </h2>
        <motion.div
          className="bg-black rounded-2xl shadow-xl shadow-gray-300/50 p-6 flex items-center justify-between"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <p className="text-white/70 font-inter">
            Connect with other home growers, share tips, and ask questions.
          </p>
          <Link
            href="#"
            className="bg-primary text-black font-bold py-2 px-4 rounded-2xl hover:bg-secondary hover:text-white transition-colors duration-300"
          >
            Join Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default function Page() {
  return (
    <main className="bg-black text-white">
      <BenefitsSection />
      <SeedKitsSection />
      <GrowingGuidesSection />
      <ExpertAdviceSection />
      <CommunityForumSection />
    </main>
  );
}