import Image from 'next/image';
import Button from '../../components/Button/Button';
import Container from '../../components/Utils/Container';
import Section from '../../components/Utils/Section';

const aircraft = [
    {
        name: 'A32NX',
        type: 'Airbus A320neo',
        image: '/img/rear_a32nx.jpg',
        imageAlt: 'FlyByWire A32NX Airbus A320neo in flight',
        description: 'A detailed A320neo simulation with custom avionics, aircraft systems, flight management, and the flyPad electronic flight bag.',
        href: '/projects/a32nx',
    },
    {
        name: 'A380X',
        type: 'Airbus A380',
        image: '/img/rear_a380x.jpg',
        imageAlt: 'FlyByWire A380X Airbus A380 at sunset',
        description: 'Take the world???s largest passenger airliner into the sim, with a custom-built flight deck and detailed systems to explore.',
        href: '/projects/a380x',
    },
];

const AircraftShowcase = () => (
    <Section id="aircraft-section" theme="light" className="relative overflow-hidden">
        <Container className="gap-10 md:gap-14">
            <div className="mx-auto max-w-3xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-dark">Our Aircraft</p>
                <h2 className="text-4xl font-bold md:text-5xl">Choose your aircraft</h2>
                <p className="mt-4 text-lg text-dark/70">
                    Two projects, built in the open by one flight simulation community.
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                {aircraft.map((plane) => (
                    <article key={plane.name} className="group overflow-hidden rounded-3xl bg-secondary text-light shadow-xl ring-1 ring-black/10">
                        <div className="relative h-64 overflow-hidden sm:h-80">
                            <Image
                                src={plane.image}
                                alt={plane.imageAlt}
                                fill
                                sizes="(min-width: 1024px) 50vw, 100vw"
                                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/15 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{plane.type}</p>
                                <h3 className="text-4xl font-bold text-white sm:text-5xl">{plane.name}</h3>
                            </div>
                        </div>
                        <div className="flex flex-col items-start gap-6 px-6 pb-7 pt-2 sm:px-8 sm:pb-9">
                            <p className="max-w-xl text-white/80">{plane.description}</p>
                            <Button theme="primary" link={plane.href}>Explore {plane.name}</Button>
                        </div>
                    </article>
                ))}
            </div>
        </Container>
    </Section>
);

export default AircraftShowcase;
