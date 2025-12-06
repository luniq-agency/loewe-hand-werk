import RevealLetters from "./RevealLetters";

interface HeroProps {
title: string,
left: string,
right: string,
image?: string,
}

export default function PageHero(props: HeroProps) {
  const imagePath = `url(${props.image})`;

    return(
            <section className="hero-home" style={{ backgroundImage: imagePath, backgroundSize: "cover"}}>
          <div className="overlay"></div>
          <div className="hero-content">
            <RevealLetters
                      text={props.left}
                      charDelay={0.04}
                      duration={0.45}
                      initialY={8}
                      revealOnView={true}
                      once={true}
                      delay={0}
                    />
          <RevealLetters
                    text={props.title}
                    charDelay={0.04}
                    duration={0.45}
                    initialY={8}
                    className="h1"
                    revealOnView={true}
                    once={true}
                    delay={0.8}
                  />
          <RevealLetters
                      text={props.right}
                      charDelay={0.04}
                      duration={0.45}
                      initialY={8}
                      revealOnView={true}
                      once={true}
                      delay={0.5}
                    />
          </div>
          </section>
    )
}