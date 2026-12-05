import Image from '../../components/Utils/Image';
import Section from '../../components/Utils/Section';
import Container from '../../components/Utils/Container';
import Button from '../../components/Button/Button';

const Installer = () => (
    <Section theme="dark">
        <Container className="grid gap-y-10 lg:grid-cols-3">
            <div className="flex items-center justify-center">
                <div className="grid gap-y-5">
                    <h2>Custom-built Installer</h2>
                    <p>
                        Our custom-built, open-source installer is where we keep our projects for you to easily install.
                    </p>
                    <Button theme="primary" link="/downloads">Download</Button>
                </div>
            </div>

            <div className="-mb-21 -mr-10 lg:col-span-2 lg:m-0 lg:grid lg:p-12">
                <Image
                    alt="FlyByWire Installer screenshot"
                    src="/pages/index/installerPreview.png"
                    width={1916}
                    height={1196}
                    sizes="(min-width: 1536px) 886px, (min-width: 1280px) 715px, (min-width: 1024px) 544px, 100vw"
                    className={`m-0 shadow-2xl
                        [transform:perspective(600px)_rotateY(20deg)_rotateX(20deg)_rotateZ(0deg)_scale(0.93)]
                        sm:[transform:perspective(800px)_rotateY(20deg)_rotateX(20deg)_rotateZ(0deg)_scale(0.93)]
                        md:[transform:perspective(1000px)_rotateY(20deg)_rotateX(20deg)_rotateZ(0deg)_scale(0.93)]
                        lg:[transform:perspective(1200px)_rotateY(20deg)_rotateX(20deg)_rotateZ(2deg)_scale(0.95)]
                        xl:[transform:perspective(1400px)_rotateY(20deg)_rotateX(20deg)_rotateZ(2deg)_scale(0.90)]`}
                />
            </div>
        </Container>
    </Section>
);

export default Installer;
