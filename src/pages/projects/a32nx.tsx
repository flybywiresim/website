import Head from 'next/head';
import { NextPage } from 'next';
import { links } from '../../constants/links';
import Button from '../../components/Button/Button';
import Section from '../../components/Utils/Section';
import Container from '../../components/Utils/Container';
import ProjectHero from '../../components/Projects/ProjectHero';
import FeatureCarousel from '../../components/Projects/Carousel/FeatureCarousel';
import GalleryCarousel from '../../components/Projects/Carousel/GalleryCarousel';
import FinaleTile from '../../components/Projects/Carousel/FinaleTile';
import ImageTile from '../../components/Projects/Carousel/ImageTile';
import GalleryTile from '../../components/Projects/Carousel/GalleryTile';
import ResourcesSection from '../../components/Projects/ResourcesSection';
import DownloadSection from '../../components/Projects/DownloadSection';

const A32NX: NextPage = () => (
    <>
        <Head>
            <title>A32NX - FlyByWire Simulations</title>
            <meta
                name="description"
                content="Discover the free, open-source A32NX Airbus A320neo for Microsoft Flight Simulator."
            />
        </Head>

        <ProjectHero
            projectHeading="FlyByWire Simulations"
            projectTitle="A32N"
            projectDescription="A free, community-developed Airbus A320neo for Microsoft Flight Simulator, with detailed systems, custom avionics, and an active open-source team."
            backgroundSrc="/img/rear_a32nx.jpg"
            buttons={[
                { label: 'Download', theme: 'primary', link: '/downloads' },
                {
                    label: 'Explore Features',
                    theme: 'secondary',
                    onClick: () => document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' }),
                },
            ]}
        />

        <Section id="features-section" className="relative overflow-hidden" theme="light">
            <Container>
                <FeatureCarousel title="Discover the A32NX" theme="light">
                    <ImageTile
                        title="Detailed Avionics and Displays"
                        imageSrc="/pages/projects/a32nx/feature-placeholder-avionics.svg"
                        imageAlt="Temporary placeholder for an A32NX cockpit and display screenshot"
                        description="The A32NX brings the Airbus flight deck to life, from the primary flight and navigation displays to the ECAM system pages."
                    />
                    <ImageTile
                        title="Custom Flight Management"
                        imageSrc="/pages/projects/a32nx/feature-placeholder-fms.svg"
                        imageAlt="Temporary placeholder for an A32NX MCDU and navigation display screenshot"
                        description="A custom flight management system supports route planning and cockpit workflows, with features such as secondary flight plans and SimBrief integration."
                    />
                    <ImageTile
                        title="flyPadOS 3 Electronic Flight Bag"
                        imageSrc="/pages/projects/a32nx/feature-placeholder-flypad.svg"
                        imageAlt="Temporary placeholder for an A32NX flyPad electronic flight bag screenshot"
                        description="The onboard flyPad brings useful flight tools into the cockpit, including dispatch, performance calculations, checklists, and chart access."
                    />
                    <ImageTile
                        title="Flight Controls and Aircraft Systems"
                        imageSrc="/pages/projects/a32nx/feature-placeholder-systems.svg"
                        imageAlt="Temporary placeholder for an A32NX aircraft systems screenshot"
                        description="Custom flight control and autopilot behavior sit alongside detailed aircraft systems, with ongoing improvements shaped by development and pilot feedback."
                    />
                    <ImageTile
                        title="A Soundscape Shaped by Pilots"
                        imageSrc="/pages/projects/a32nx/feature-placeholder-sounds.svg"
                        imageAlt="Temporary placeholder for an A32NX engine and soundscape screenshot"
                        description="The A32NX sound set is informed by A320 and A320neo pilot feedback, including the distinctive sounds of the power transfer unit."
                    />
                    <FinaleTile
                        title="And more for every flight"
                        features={[
                            'SimBrief integration',
                            'Navigraph charts',
                            'GSX integration',
                            'Hoppie ACARS',
                            'Secondary flight plan',
                            'Free and open source',
                        ]}
                    />
                </FeatureCarousel>
            </Container>
        </Section>

        <Section className="relative" theme="dark">
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                style={{ backgroundImage: 'url(/pages/index/Airfoil.png)', backgroundPosition: 'center', backgroundSize: 'cover' }}
                aria-hidden="true"
            />
            <Container>
                <ResourcesSection
                    title="Tutorials and Documentation"
                    description="Learn the aircraft at your own pace with guides and references from the FlyByWire team and community."
                    resources={[
                        {
                            description: 'Start with a practical introduction to operating the aircraft, from cockpit preparation through landing.',
                            button: { label: "Beginner's Guide", theme: 'primary', link: 'https://docs.flybywiresim.com/pilots-corner/a32nx/a32nx-beginner-guide/overview/' },
                        },
                        {
                            description: 'Explore the cockpit interactively and find explanations for the panels and controls on board.',
                            button: { label: 'Interactive Flight Deck', theme: 'primary', link: 'https://docs.flybywiresim.com/pilots-corner/a32nx/a32nx-briefing/flight-deck/' },
                        },
                        {
                            description: 'Read focused guides to aircraft features, including the custom flight management system.',
                            button: { label: 'Feature Guides', theme: 'primary', link: 'https://docs.flybywiresim.com/aircraft/a32nx/feature-guides/' },
                        },
                        {
                            description: 'Set up the aircraft and keep it up to date with the FlyByWire Installer.',
                            button: { label: 'Installation Guide', theme: 'primary', link: links.installation_guide },
                        },
                    ]}
                />
            </Container>
        </Section>

        <Section theme="light" className="overflow-hidden">
            <Container>
                <GalleryCarousel title="A32NX Gallery" theme="light">
                    <GalleryTile imageSrc="/img/rear_a32nx.jpg" imageAlt="A32NX viewed from behind in flight" />
                    <GalleryTile imageSrc="/img/a32nxwing.png" imageAlt="A32NX wing view" />
                    <GalleryTile imageSrc="/img/a32nxwing2.jpg" imageAlt="A32NX wing view in the simulator" />
                    <FinaleTile
                        title="Share your screenshots"
                        backgroundImage="/img/rear_a32nx.jpg"
                        background="rgb(23 30 44 / 0.68)"
                        className="border-0 text-light"
                    >
                        <p className="max-w-md">
                            Join the community to share your flights, meet other sim pilots, and connect with the people building the A32NX.
                        </p>
                        <Button theme="discordSecondary" link={links.discord}>
                            <span aria-hidden="true" className="h-4 w-5 bg-current [mask:url(/svg/social/discord.svg)_center/contain_no-repeat]" />
                            Join the Community
                        </Button>
                    </FinaleTile>
                </GalleryCarousel>
            </Container>
        </Section>

        <DownloadSection
            heading="Ready for Takeoff?"
            description="The A32NX is free to fly. Download the FlyByWire Installer to install and update the aircraft, or visit the downloads page for direct files."
            buttons={[
                { label: 'Direct Downloads', theme: 'secondary', link: '/downloads' },
                { label: 'Download Installer', theme: 'primary', link: '/downloads' },
                { label: 'Installation Guide', theme: 'secondary', link: links.installation_guide },
            ]}
        />
    </>
);

export default A32NX;
