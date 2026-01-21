import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Blockchain & Smart Contracts
  { name: "Solidity", category: "blockchain" },
  { name: "Web3.js", category: "blockchain" },
  { name: "Ethers.js", category: "blockchain" },
  { name: "Hardhat", category: "blockchain" },
  { name: "Truffle", category: "blockchain" },
  { name: "OpenZeppelin", category: "blockchain" },
  { name: "IPFS", category: "blockchain" },
  { name: "MetaMask Integration", category: "blockchain" },

  // Frontend & dApp Development
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "TailwindCSS", category: "frontend" },
  { name: "Wagmi", category: "frontend" },
  { name: "RainbowKit", category: "frontend" },

  // Backend & Infrastructure
  { name: "Node.js", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "Moralis", category: "backend" },

  // Blockchain Networks & Tools
  { name: "Ethereum", category: "networks" },
  { name: "Polygon", category: "networks" },
  { name: "Arbitrum", category: "networks" },
  { name: "Base", category: "networks" },
  { name: "Monad", category: "networks" },
  { name: "CAMP", category: "networks" },

  // Tools & Testing
  { name: "Git/GitHub", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "Chainlink", category: "tools" },
  { name: "TheGraph", category: "tools" },
  { name: "Remix IDE", category: "tools" },
  { name: "VS Code", category: "tools" },
];

const categories = ["all", "blockchain", "frontend", "backend", "networks", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Web3 Tech Stack</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="relative group cursor-pointer"
            >
              {/* Animated gradient border */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse-subtle"></div>
              
              {/* Skill card */}
              <div className="relative px-6 py-3 bg-card rounded-lg leading-none flex items-center">
                <span className="text-foreground font-medium group-hover:text-primary transition-colors duration-300">
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
