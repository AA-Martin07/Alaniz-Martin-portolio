import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing readable and maintainable code following best practices.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing applications for smooth and efficient user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Open to collaboration and always learning from other developers.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Always learning new tools, technologies, and best practices.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Trainee Fullstack Developer
              <span className="font-serif italic font-normal text-white">
                <br></br>
                focused on creating clean and usable experiences.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm a self-taught frontend developer with a strong passion for building modern web applications. 
                My journey started with curiosity and has grown into a consistent process of learning, building, and improving.
              </p>
              <p>
                I also studied Programming (not completed), which helped me build a solid foundation.
              </p>
              <p>
                I'm constantly learning new technologies, working on personal projects, and improving my skills every day.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Focused on learning, building things that people can actually use."
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};