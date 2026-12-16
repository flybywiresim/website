import Image from 'next/image';
import Section from '../../components/Utils/Section';
import Container from '../../components/Utils/Container';
import Button from '../../components/Button/Button';

const Hero = () => (
    <Section className="relative isolate flex min-h-screen items-center overflow-hidden !py-0" theme="dark">
        <div className="absolute inset-0" aria-hidden="true">
            <Image
                src="/img/rear_a380x.jpg"
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-secondary/30" />
        </div>

        <Container className="relative z-10 w-full py-32 md:py-40">
            <div className="max-w-4xl">
                <div className="mb-6 flex items-center gap-3 text-3xl font-normal tracking-normal text-primary">
                    <h4 className="font-normal leading-4 text-primary">FlyByWire Simulations</h4>
                </div>
                <h1 className="max-w-prose">
                    Fly the Aircraft.
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-xl">
                    The leading free and open-source community aiming for high fidelity aircraft in Microsoft Flight Simulator, fly with our in-depth systems or put your skills to the test by contributing to the project.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                    <Button
                        theme="primary"
                        onClick={() => document.getElementById('aircraft-section')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Explore the aircraft
                    </Button>
                    <Button theme="secondary" link="/downloads">Get the Installer</Button>
                </div>
            </div>
        </Container>
    </Section>
);

export default Hero;
