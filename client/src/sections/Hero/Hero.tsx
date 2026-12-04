import "./Hero.scss";

import clsx from "clsx";

import { useMediaQuery } from "~/hooks/useMediaQuery";

interface HeroProps {
  title: string;
  description: string;
  imageSrc: string;
  variant: "red" | "yellow" | "green";
}

const Hero = ({ title, description, imageSrc, variant }: HeroProps) => {
  const isMobile = useMediaQuery("mobile");

  return (
    <div className={clsx("hero", `hero--${variant}`)}>
      <div className="hero__inner container">
        <div className="hero__body">
          <h1 className="hero__title">{title}</h1>
          <p className="hero__description">{description}</p>
        </div>

        {!isMobile && (
          <img
            src={imageSrc}
            alt=""
            width={500}
            height={350}
            className="hero__image"
          />
        )}
      </div>
    </div>
  );
};

export default Hero;
