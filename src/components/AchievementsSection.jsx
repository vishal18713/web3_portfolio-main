import { Trophy, Calendar, ExternalLink, Twitter, Linkedin } from "lucide-react";

const achievements = [
  {
    id: 1,
    title: "Hack-O-Fiesta V-5.0",
    event: "Equinox IIIT Lucknow",
    date: "April 2024",
    position: "1st Place",
    description: "A decentralized marketplace for codebase as NFTs, enabling developers to buy, sell, and trade code snippets and projects securely.",
    technologies: ["Solidity", "React", "Web3.js"],
    prize: "$500 USD",
    links: {
      twitter: "https://twitter.com/dummy-link",
      linkedin: "https://linkedin.com/dummy-link",
      project: "#"
    }
  },
  {
    id: 2,
    title: "Hack-O-Fiesta V-5.0 Ethereum Track",
    event: "Ethereum Foundation",
    date: "April 2024",
    position: "2nd Place",
    description: "A decentralized marketplace for codebase as NFTs, enabling developers to buy, sell, and trade code snippets and projects securely.",
    technologies: ["Solidity", "Polygon", "IPFS", "Next.js"],
    prize: "$250 USD",
    links: {
      twitter: "https://twitter.com/dummy-link",
      linkedin: "https://linkedin.com/dummy-link",
      project: "#"
    }
  },
  {
    id: 3,
    title: "Based India",
    event: "Base India Hackathon",
    date: "October 2023",
    position: "Special Recognition",
    description: "Built a decentralized music funding and revenue-sharing platform for artists and listeners on Ethereum.",
    technologies: ["Base", "Solidity", "React", "Node.js", "PostgreSQL"],
    prize: "Special Recognition",
    links: {
      twitter: "https://twitter.com/dummy-link",
      linkedin: "https://linkedin.com/dummy-link",
      project: "#"
    }
  },
  {
    id: 4,
    title: "CAMP Network Bounty",
    event: "Wizz HQ",
    date: "July 2025",
    position: "Top 10 Worldwide Finalist",
    description: "Selected as one of the top 10 worldwide for an intensive blockchain development bounty program.",
    technologies: ["Solidity", "Hardhat", "TypeScript", "OpenZeppelin"],
    prize: "Top 10 Worldwide Finalist",
    links: {
      twitter: "https://twitter.com/dummy-link",
      linkedin: "https://linkedin.com/dummy-link",
      project: "#"
    }
  },
  {
    id: 5,
    title: "Monad Blitz Winner",
    event: "Monad-Blitz IIIT Lucknow",
    date: "August 2025",
    position: "2nd Place",
    description: "A decentralized gaming platform where staked players compete in a live Grab or Share game, while spectators stake on the outcome and earn rewards based on their predictions.",
    technologies: ["zk-SNARKs", "Solidity", "React", "IPFS", "Ceramic"],
    prize: "$300 USDC",
    links: {
      twitter: "https://twitter.com/dummy-link",
      linkedin: "https://linkedin.com/dummy-link",
      project: "#"
    }
  }
];

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Hackathon <span className="text-primary">Achievements</span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          My journey through the Web3 ecosystem, winning hackathons and building 
          innovative blockchain solutions that push the boundaries of decentralized technology.
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary to-primary/20"></div>

          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:gap-12 gap-6`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 flex items-center justify-center">
                  <div className="w-2 h-2 bg-background rounded-full"></div>
                </div>

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-12 md:ml-0`}>
                  <div className="gradient-border p-6 card-hover bg-card rounded-lg">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-primary/10">
                          <Trophy className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/20 text-primary rounded-full mb-2">
                            {achievement.position}
                          </span>
                          <h3 className="text-xl font-semibold">{achievement.title}</h3>
                        </div>
                      </div>
                    </div>

                    {/* Date and Event */}
                    <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{achievement.date} • {achievement.event}</span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {achievement.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {achievement.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary/70 text-secondary-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Prize and Links */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <span className="text-sm font-medium text-primary">
                        🏆 {achievement.prize}
                      </span>
                      
                      <div className="flex items-center gap-3">
                        <a
                          href={achievement.links.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                          <Twitter className="h-4 w-4" />
                        </a>
                        <a
                          href={achievement.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                          <Linkedin className="h-4 w-4" />
                        </a>
                        <a
                          href={achievement.links.project}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for desktop layout */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Want to collaborate on the next big Web3 innovation?
          </p>
          <a href="#contact" className="cosmic-button">
            Let's Build Together
          </a>
        </div>
      </div>
    </section>
  );
};
