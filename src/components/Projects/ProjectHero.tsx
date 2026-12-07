import { ReactNode, useEffect, useRef } from 'react';
import Image from '../Utils/Image';
import Section from '../Utils/Section';
import Container from '../Utils/Container';
import Button from '../Button/Button';
import useReducedMotion from '../../hooks/useReducedMotion';
import { optimisedImageSrc } from '../../lib/images/optimised';

interface ButtonConfig {
    label: string;
    theme: 'primary' | 'secondary' | 'positive' | 'caution' | 'danger' | 'discord';
    link?: string;
    onClick?: () => void;
    target?: '_blank' | '_parent' | '_self' | '_top';
    rel?: string;
}

interface ProjectHeroProps {
    projectHeading?: string;
    projectSubheading?: string;
    projectTitle?: string;
    projectDescription: string;
    buttons?: ButtonConfig[];
    HeroVideo?: string;
    HeroVideoFallback?: string;
    HeroVideoPoster?: string;
    backgroundSrc?: string;
}

const VideoBackground = (props: { HeroVideo?: string; HeroVideoFallback?: string; HeroVideoPoster?: string }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        if (videoRef.current) {
            if (reducedMotion) {
                videoRef.current.pause();
            } else {
                videoRef.current.play().catch(() => {});
            }
        }
    }, [reducedMotion]);

    if (!props.HeroVideo && !props.HeroVideoFallback && !props.HeroVideoPoster) {
        return null;
    }

    if (reducedMotion || (!props.HeroVideo && !props.HeroVideoFallback)) {
        return props.HeroVideoPoster ? (
            <Image
                src={props.HeroVideoPoster}
                alt=""
                fill
                className="-z-10 object-cover"
                sizes="100vw"
                loading="eager"
                fetchPriority="high"
                aria-hidden="true"
            />
        ) : null;
    }

    return (
        <div className="absolute -z-10 inset-0">
            <video
                ref={videoRef}
                className="h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={props.HeroVideoPoster && optimisedImageSrc(props.HeroVideoPoster, 1920)}
                preload="metadata"
                aria-hidden="true"
            >
                {props.HeroVideo && <source src={props.HeroVideo} type="video/webm" />}
                {props.HeroVideoFallback && <source src={props.HeroVideoFallback} type="video/mp4" />}
            </video>
        </div>
    );
};

const ButtonGroup = (props: {children: ReactNode}) => (
    <ul className="my-4 flex gap-4 justify-center">
        {props.children}
    </ul>
);

const Hero = (props: ProjectHeroProps) => {
    const strokeStyle: React.CSSProperties = {
        WebkitTextStroke: '3px var(--color-brand-cyan-main)',
        color: 'transparent',
    };

    const defaultButtons: ButtonConfig[] = [
        { label: 'Download', theme: 'primary', link: '/downloads' },
        { label: 'Learn More', theme: 'secondary' },
    ];

    const buttons = props.buttons ?? defaultButtons;

    return (
        <Section className="relative flex flex-col justify-center bg-black/50 bg-gradient-to-bl from-primary/30 to-secondary">
            {props.backgroundSrc && (
                <div className="absolute -z-10 h-screen w-screen">
                    <Image
                        src={props.backgroundSrc}
                        alt="Background"
                        fill
                        className="object-cover"
                        sizes="100vw"
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
            )}
            {(props.HeroVideo || props.HeroVideoFallback || props.HeroVideoPoster) && (
                <VideoBackground HeroVideo={props.HeroVideo} HeroVideoFallback={props.HeroVideoFallback} HeroVideoPoster={props.HeroVideoPoster} />
            )}
            <Container className="h-144 justify-center" display="flex flex-col">
                <div className="mx-auto max-w-prose text-center">
                    {props.projectHeading && (
                        <h4
                            className="reveal-fade-in-up font-normal leading-4 text-primary motion-safe:opacity-0"
                            style={{ animationDelay: '0.5s' }}
                        >
                            {props.projectHeading}
                        </h4>
                    )}
                    {props.projectSubheading && (
                        <h2 className="mb-6 font-semibold text-white">{props.projectSubheading}</h2>
                    )}
                    {props.projectTitle && (
                        <div className="reveal-animate inline-flex items-baseline motion-safe:opacity-0">
                            <h1 className="text-white uppercase">{props.projectTitle}</h1>
                            <h1 className="reveal-glow" style={{ ...strokeStyle, animationDelay: '0.7s' }}>X</h1>
                        </div>
                    )}
                    <p
                        className="reveal-fade-in-down max-w-xl motion-safe:opacity-0"
                        style={{ animationDelay: '0.5s' }}
                    >
                        {props.projectDescription}
                    </p>
                    <div
                        className="reveal-fade-in motion-safe:opacity-0"
                        style={{ animationDelay: '1s' }}
                    >
                        <ButtonGroup>
                            {buttons.map((button, index) => (
                                <Button
                                    key={index}
                                    theme={button.theme}
                                    link={button.link}
                                    onClick={button.onClick}
                                    target={button.target}
                                    rel={button.rel}
                                >
                                    {button.label}
                                </Button>
                            ))}
                        </ButtonGroup>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default Hero;
