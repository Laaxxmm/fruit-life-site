"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import { Inter, Lexend } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const lexend = Lexend({ subsets: ['latin'] });

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic here
    console.log("Form submitted", { name, email, message });
    // Clear the form after submission
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-muted rounded-2xl shadow-xl shadow-gray-300/50 p-6 md:p-8 lg:p-10"
    >
      <h3 className={`text-2xl text-white font-bold mb-4 ${lexend.className}`}>Send us a message</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className={`block text-sm font-medium text-white ${inter.className}`}>
            Your Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary bg-black text-white ${inter.className}`}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className={`block text-sm font-medium text-white ${inter.className}`}>
            Your Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary bg-black text-white ${inter.className}`}
            required
          />
        </div>
        <div>
          <label htmlFor="message" className={`block text-sm font-medium text-white ${inter.className}`}>
            Your Message
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary bg-black text-white ${inter.className}`}
            required
          />
        </div>
        <div>
          <button
            type="submit"
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-primary hover:bg-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-300"
          >
            Submit
          </button>
        </div>
      </form>
    </motion.div>
  );
};

const ContactDetails = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="space-y-6"
    >
      <h3 className={`text-2xl text-white font-bold ${lexend.className}`}>Contact Information</h3>
      <div className="space-y-3">
        <div className="flex items-center space-x-3">
          <MapPin className="h-6 w-6 text-primary" />
          <p className={`text-white ${inter.className}`}>123 Organic Lane, Bangalore, India</p>
        </div>
        <div className="flex items-center space-x-3">
          <Phone className="h-6 w-6 text-primary" />
          <p className={`text-white ${inter.className}`}>+91 9876543210</p>
        </div>
        <div className="flex items-center space-x-3">
          <Mail className="h-6 w-6 text-primary" />
          <p className={`text-white ${inter.className}`}>support@fruitlife.com</p>
        </div>
      </div>
    </motion.div>
  );
};

const SocialMediaLinks = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <h3 className={`text-2xl text-white font-bold mb-4 ${lexend.className}`}>Follow us</h3>
      <div className="flex space-x-4">
        <a href="#" className="text-white hover:text-primary transition-colors duration-300">
          <Instagram className="h-7 w-7" />
        </a>
        <a href="#" className="text-white hover:text-primary transition-colors duration-300">
          <Facebook className="h-7 w-7" />
        </a>
        <a href="#" className="text-white hover:text-primary transition-colors duration-300">
          <Twitter className="h-7 w-7" />
        </a>
        <a href="#" className="text-white hover:text-primary transition-colors duration-300">
          <Linkedin className="h-7 w-7" />
        </a>
      </div>
    </motion.div>
  );
};

const Page = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,204,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,204,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className={`text-[clamp(3rem, 8vw, 6rem)] font-bold mb-8 text-center ${lexend.className}`}
        >
          Contact Us
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <ContactForm />
          <div className="space-y-6">
            <ContactDetails />
            <SocialMediaLinks />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;