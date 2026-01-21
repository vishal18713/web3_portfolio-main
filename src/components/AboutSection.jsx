import { Briefcase, Code, Coins } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Full-Stack Blockchain Developer
            </h3>

            <p className="text-muted-foreground">
              I'm a 3rd year student at IIIT Lucknow, passionate about blockchain and Web3. 
              Over the past 2 years, I've been actively exploring and developing decentralized applications, 
              especially on Ethereum and its networks.
            </p>

            <p className="text-muted-foreground">
              I've won multiple hackathons and love building innovative solutions in the Web3 space. 
              I'm always learning and experimenting with new technologies, aiming to contribute to the future of decentralized systems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Let's Build Web3
              </a>

              <a
                href="#"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Smart Contract Development</h4>
                  <p className="text-muted-foreground">
                    Building secure and gas-optimized smart contracts using Solidity 
                    and Vyper for various blockchain networks.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Coins className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">DeFi & NFT Solutions</h4>
                  <p className="text-muted-foreground">
                    Creating decentralized finance protocols, yield farming platforms, 
                    and NFT marketplaces with advanced tokenomics.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack dApp Development</h4>
                  <p className="text-muted-foreground">
                    End-to-end development of decentralized applications with React, 
                    Web3.js, and modern backend technologies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
