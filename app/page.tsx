import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { FocusHero } from "@/components/focus-hero";
import { InspirationGallery } from "@/components/inspiration-gallery";
import { ProcessSteps } from "@/components/process-steps";
import { Reveal } from "@/components/reveal";
import { ScrollLink } from "@/components/scroll-link";
import { SiteMenu } from "@/components/site-menu";
import { faqItems } from "@/data/faq";

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Forma Studio",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="site-header">
        <SiteMenu />

        <ScrollLink className="wordmark" targetId="inicio" aria-label="Forma Studio, ir al inicio">
          <Image
            className="wordmark-logo"
            src="/brand/forma-logo.svg"
            alt=""
            width={440}
            height={120}
            priority
          />
          <Image
            className="wordmark-icon"
            src="/brand/forma-icon.svg"
            alt=""
            width={120}
            height={120}
            priority
          />
        </ScrollLink>
        <ScrollLink className="header-contact" targetId="contacto">Lorem ipsum</ScrollLink>
      </header>

      <main>
        <FocusHero />

        <Reveal>
          <section className="approach page-section" id="enfoque" aria-labelledby="approach-title">
            <div className="approach-copy">
              <h2 id="approach-title">Lorem ipsum dolor</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a
                ante venenatis dapibus posuere velit aliquet.
              </p>
            </div>
            <figure className="approach-image">
              <Image
                src="/visuals/study-approach.svg"
                alt="Composición abstracta de bloques y superficies neutras"
                fill
                sizes="(max-width: 768px) 92vw, 48vw"
              />
            </figure>
          </section>
        </Reveal>

        <section className="gallery page-section" id="inspiracion" aria-labelledby="gallery-title">
          <Reveal className="section-intro">
            <h2 id="gallery-title">Lorem ipsum gallery</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed odio dui, etiam
              porta sem malesuada magna mollis euismod.
            </p>
          </Reveal>
          <InspirationGallery />
        </section>

        <Reveal>
          <section className="materials page-section" id="materiales" aria-labelledby="materials-title">
            <div className="materials-images">
              <figure className="material-main-image">
                <Image
                  src="/visuals/study-material.svg"
                  alt="Composición abstracta de texturas y planos"
                  fill
                  sizes="(max-width: 768px) 92vw, 58vw"
                />
              </figure>
              <figure className="material-detail-image">
                <div>
                  <Image
                    src="/visuals/study-material.svg"
                    alt="Detalle abstracto de textura y color"
                    fill
                    sizes="(max-width: 768px) 44vw, 22vw"
                  />
                </div>
              </figure>
            </div>
            <div className="materials-copy">
              <h2 id="materials-title">Lorem ipsum material</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas faucibus mollis
                interdum, cras mattis consectetur purus sit amet fermentum.
              </p>
              <ul>
                <li>Lorem ipsum dolor sit amet</li>
                <li>Consectetur adipiscing elit</li>
                <li>Vestibulum id ligula porta</li>
              </ul>
            </div>
          </section>
        </Reveal>

        <section className="process page-section" id="proceso" aria-labelledby="process-title">
          <Reveal className="section-intro process-intro">
            <h2 id="process-title">Lorem ipsum process</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </Reveal>
          <ProcessSteps />
        </section>

        <section className="faq page-section" id="preguntas" aria-labelledby="faq-title">
          <Reveal className="section-intro faq-intro">
            <h2 id="faq-title">Lorem ipsum questions</h2>
          </Reveal>
          <FaqAccordion />
        </section>

        <section className="contact page-section" id="contacto" aria-labelledby="contact-title">
          <Reveal className="contact-copy">
            <h2 id="contact-title">Lorem ipsum contact</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum
              nulla sed consectetur.
            </p>
          </Reveal>
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <ScrollLink className="footer-logo" targetId="inicio" aria-label="Forma Studio, ir al inicio">
          <Image
            src="/brand/forma-logo-inverted.svg"
            alt=""
            width={440}
            height={120}
          />
        </ScrollLink>
        <p>Lorem ipsum dolor</p>
        <a href="#inicio">Lorem link</a>
        <p>© {new Date().getFullYear()} · Demo template</p>
      </footer>
    </>
  );
}
