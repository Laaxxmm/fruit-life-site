"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { CircleHelp, Sprout, Leaf, Edit, CircleArrowLeft, TriangleAlert, MessageCircleQuestion, Factory, Droplets, Cone, ArrowRight, ShoppingCart, CheckCircle, Truck, Sun, Cloud, Thermometer, Umbrella, Lightbulb, PackageCheck, Search, Filter, SortAsc, SortDesc } from "lucide-react";

const fruitCategories = [
    { id: 1, name: "Berries", image: "/images/berry.png" },
    { id: 2, name: "Citrus", image: "/images/citrus.png" },
    { id: 3, name: "Stone Fruits", image: "/images/stonefruit.png" },
    { id: 4, name: "Melons", image: "/images/melon.png" },
    { id: 5, name: "Tropical Fruits", image: "/images/tropicalfruit.png" },
];

const featuredFruits = [
    { id: 101, name: "Organic Strawberries", price: 7.99, image: "/images/strawberry.png", description: "Juicy and sweet, perfect for snacking." },
    { id: 102, name: "Navel Oranges", price: 5.49, image: "/images/orange.png", description: "High in Vitamin C, a citrus delight." },
    { id: 103, name: "Sweet Peaches", price: 6.99, image: "/images/peach.png", description: "Delicious and refreshing, a taste of summer." },
];

const seasonalFruits = [
    { id: 201, name: "Autumn Apples", season: "Autumn", image: "/images/apple.png", description: "Crisp and flavorful, ideal for pies." },
    { id: 202, name: "Winter Grapefruit", season: "Winter", image: "/images/grapefruit.png", description: "Tangy and invigorating, a winter warmer." },
    { id: 203, name: "Spring Cherries", season: "Spring", image: "/images/cherry.png", description: "Sweet and succulent, a springtime treat." },
];

const fruitDetails = {
    apple: {
        name: "Royal Gala Apple",
        description: "A sweet and crisp apple, perfect for snacking and baking. Grown with organic practices.",
        benefits: ["Rich in fiber", "Good source of Vitamin C", "Promotes heart health"],
        growingMethods: "Organically grown in pesticide-free orchards with sustainable irrigation."
    },
    orange: {
        name: "Valencia Orange",
        description: "A juicy and refreshing orange, known for its vibrant flavor and high vitamin C content.",
        benefits: ["Excellent source of Vitamin C", "Boosts immune system", "Supports skin health"],
        growingMethods: "Cultivated using sustainable farming practices with minimal environmental impact."
    }
};

const growingPractices = [
    { id: 301, name: "Organic Farming", description: "No synthetic pesticides or fertilizers used." },
    { id: 302, name: "Sustainable Irrigation", description: "Efficient water usage to conserve resources." },
    { id: 303, name: "Soil Health Management", description: "Promoting healthy soil for nutrient-rich fruits." },
];

// Sub-Component: FruitCategory
const FruitCategory = ({ category }: { category: { id: number; name: string; image: string } }) => {
    return (
        <Link href="#" className="flex flex-col items-center p-4 rounded-lg shadow-xl shadow-gray-300/50 hover:scale-105 transition-transform duration-300">
            <Image src={category.image} alt={category.name} width={80} height={80} className="mb-2" />
            <h3 className="text-lg font-semibold text-white">{category.name}</h3>
        </Link>
    );
};

// Sub-Component: FeaturedFruit
const FeaturedFruit = ({ fruit }: { fruit: { id: number; name: string; price: number; image: string; description: string } }) => {
    return (
        <div className="flex flex-col p-6 rounded-2xl shadow-xl shadow-gray-300/50">
            <Image src={fruit.image} alt={fruit.name} width={120} height={120} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white">{fruit.name}</h3>
            <p className="text-gray-300 text-[clamp(0.875rem,1.5vw,1rem)]">{fruit.description}</p>
            <p className="text-primary font-bold mt-2">${fruit.price}</p>
            <button className="bg-primary text-black py-2 px-4 rounded-md mt-4 hover:bg-secondary transition-colors duration-300">
                Add to Cart <ShoppingCart className="inline-block ml-2" size={16} />
            </button>
        </div>
    );
};

// Sub-Component: SeasonalFruit
const SeasonalFruit = ({ fruit }: { fruit: { id: number; name: string; season: string; image: string; description: string } }) => {
    return (
        <div className="flex flex-col items-center p-4 rounded-lg shadow-xl shadow-gray-300/50">
            <Image src={fruit.image} alt={fruit.name} width={100} height={100} className="mb-2" />
            <h3 className="text-lg font-semibold text-white">{fruit.name}</h3>
            <p className="text-gray-300 text-[clamp(0.875rem,1.5vw,1rem)]">{fruit.description}</p>
            <p className="text-secondary font-bold">{fruit.season} Season</p>
        </div>
    );
};

// Sub-Component: FruitDetailsSection
const FruitDetailsSection = ({ fruit }: { fruit: { name: string; description: string; benefits: string[]; growingMethods: string } }) => {
    return (
        <div className="bg-muted rounded-2xl p-8 shadow-xl shadow-gray-300/50">
            <h3 className="text-2xl font-semibold text-white mb-4">{fruit.name}</h3>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-4">{fruit.description}</p>
            <h4 className="text-xl font-semibold text-white mb-2">Benefits:</h4>
            <ul className="list-disc list-inside text-gray-300 text-[clamp(1rem,2vw,1.25rem)] mb-4">
                {fruit.benefits.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                ))}
            </ul>
            <h4 className="text-xl font-semibold text-white mb-2">Growing Methods:</h4>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">{fruit.growingMethods}</p>
        </div>
    );
};

// Sub-Component: GrowingPractice
const GrowingPractice = ({ practice }: { practice: { id: number; name: string; description: string } }) => {
    return (
        <div className="flex flex-col p-6 rounded-2xl shadow-xl shadow-gray-300/50">
            <h3 className="text-xl font-semibold text-white">{practice.name}</h3>
            <p className="text-gray-300 text-[clamp(1rem,2vw,1.25rem)]">{practice.description}</p>
        </div>
    );
};

// Main Page Component
export default function Page() {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeInOut" } }
    };

    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true });

    return (
        <div className="bg-black text-white min-h-screen">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

            {/* Fruit Categories Section */}
            <section className="py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-12 text-center">Fruit Categories</h2>
                    <motion.div
                        ref={sectionRef}
                        variants={container}
                        initial="hidden"
                        animate={isInView ? "show" : "hidden"}
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {fruitCategories.map(category => (
                            <motion.div variants={item} key={category.id}>
                                <FruitCategory category={category} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Featured Fruits Section */}
            <section className="py-24 md:py-32 bg-muted">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-12 text-center">Featured Fruits</h2>
                    <motion.div
                        ref={sectionRef}
                        variants={container}
                        initial="hidden"
                        animate={isInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredFruits.map(fruit => (
                            <motion.div variants={item} key={fruit.id}>
                                <FeaturedFruit fruit={fruit} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Seasonal Fruits Section */}
            <section className="py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-12 text-center">Seasonal Fruits</h2>
                    <motion.div
                        ref={sectionRef}
                        variants={container}
                        initial="hidden"
                        animate={isInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {seasonalFruits.map(fruit => (
                            <motion.div variants={item} key={fruit.id}>
                                <SeasonalFruit fruit={fruit} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Fruit Details Section */}
            <section className="py-24 md:py-32 bg-muted">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-12 text-center">Fruit Details</h2>
                    <motion.div
                        ref={sectionRef}
                        variants={container}
                        initial="hidden"
                        animate={isInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div variants={item}>
                            <FruitDetailsSection fruit={fruitDetails.apple} />
                        </motion.div>
                        <motion.div variants={item}>
                            <FruitDetailsSection fruit={fruitDetails.orange} />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Growing Practices Section */}
            <section className="py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-12 text-center">Growing Practices</h2>
                    <motion.div
                        ref={sectionRef}
                        variants={container}
                        initial="hidden"
                        animate={isInView ? "show" : "hidden"}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {growingPractices.map(practice => (
                            <motion.div variants={item} key={practice.id}>
                                <GrowingPractice practice={practice} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}