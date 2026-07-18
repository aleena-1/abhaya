"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Sparkles,
  Star,
  X
} from "lucide-react";

const nav = ["Home", "Collections", "Services", "Gallery", "About", "Contact"];

const looks = [
  {
    title: "The Blouse Edit",
    image: "/images/abhaya-studio-saree.png",
    copy: "Silk, border, and fall shaped into a blouse that holds its posture with quiet confidence."
  },
  {
    title: "Lehenga Reverie",
    image: "/images/abhaya-pink-lehenga.png",
    copy: "A custom silhouette measured for movement, ceremony, and the first entrance."
  },
  {
    title: "Peach Afterglow",
    image: "/images/abhaya-peach-set.png",
    copy: "Soft net, delicate embroidery, and a finish made to catch warm evening light."
  }
];

const services = [
  { title: "Designer Blouses", copy: "Necklines, sleeves, lining, and fall finished to sit beautifully." },
  { title: "Lehenga Stitching", copy: "Ceremonial volume shaped for movement, photographs, and comfort." },
  { title: "Saree Stitching", copy: "Blouses, fall, pico, and drape details refined for the fabric." },
  { title: "Bridal Wear", copy: "Statement silhouettes for trials, rituals, and the final entrance." },
  { title: "Aari Work", copy: "Hand-led surface detail with pearls, zari, thread, and shimmer." },
  { title: "Alterations", copy: "Quiet corrections that make a loved garment feel made again." },
  { title: "Kids Dresses", copy: "Festive fits made soft, practical, and photogenic." },
  { title: "Fashion Consultation", copy: "A guided direction for color, occasion, fabric, and finish." }
];

const designerOptions = {
  neck: ["Boat", "Sweetheart", "High"],
  sleeve: ["Elbow", "Cape", "Sleeveless"],
  fabric: ["Silk", "Net", "Organza"],
  embroidery: ["Gold Zari", "Pearl Vine", "Minimal"],
  occasion: ["Wedding", "Reception", "Festive"]
};

const designerPreviewImages = [
  {
    image: "/images/abhaya-studio-saree.png",
    label: "Silk saree blouse",
    note: "A rich drape with warm contrast and a tailored blouse finish."
  },
  {
    image: "/images/abhaya-peach-set.png",
    label: "Net embroidered set",
    note: "Soft translucent layers with delicate embroidery and evening light."
  },
  {
    image: "/images/abhaya-pink-lehenga.png",
    label: "Organza lehenga mood",
    note: "A bright ceremonial silhouette with volume, shimmer, and movement."
  }
];

const heroSlides = [
  {
    image: "/images/abhaya-pink-lehenga.png",
    label: "Pink lehenga in the Abhaya atelier",
    title: "Bridal volume",
    kicker: "Lehenga"
  },
  {
    image: "/images/abhaya-peach-set.png",
    label: "Peach embroidered boutique set",
    title: "Evening embroidery",
    kicker: "Occasion Wear"
  },
  {
    image: "/images/abhaya-studio-saree.png",
    label: "Silk saree blouse on mannequin",
    title: "Saree blouse study",
    kicker: "Custom Fit"
  }
];

const gallery = [
  { image: "/images/abhaya-studio-saree.png", label: "Saree blouse study" },
  { image: "/images/abhaya-peach-set.png", label: "Peach embroidered set" },
  { image: "/images/abhaya-pink-lehenga.png", label: "Pink lehenga silhouette" },
  { image: "/images/abhaya-blue-card.png", label: "Boutique direction card" }
];

const testimonials = [
  "The blouse fit was so precise that the saree felt completely new.",
  "Abhaya understood the look before I found the words for it.",
  "Every trial felt calm, personal, and beautifully detailed."
];

const appointmentLink =
  "https://wa.me/919849106966?text=Hello%20Abhaya%20Tailoring%20Boutique%2C%20I%20would%20like%20to%20book%20a%20consultation.";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [selection, setSelection] = useState({
    neck: "Boat",
    sleeve: "Elbow",
    fabric: "Silk",
    embroidery: "Gold Zari",
    occasion: "Wedding"
  });

  const { scrollYProgress } = useScroll();
  const heroScale = useTransform(scrollYProgress, [0, 0.22], [1, 1.14]);
  const haloRotate = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const designerPreviewIndex =
    Object.entries(designerOptions).reduce((total, [key, values]) => {
      return total + values.indexOf(selection[key as keyof typeof selection]);
    }, 0) % designerPreviewImages.length;
  const designerPreview = designerPreviewImages[designerPreviewIndex];
  const selectionKey = Object.values(selection).join("-");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <main>
      <motion.div className="progress" style={{ width: progressWidth }} />

      <nav className="nav">
        <a className="brandMark" href="#home" aria-label="Abhaya home">
          <span>A</span>
          <small>ABHAYA</small>
        </a>
        <div className="navLinks">
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>
        <a className="navCta" href="tel:+919849106966">
          Book Appointment
        </a>
        <button className="menuButton" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
          <Menu size={20} />
        </button>
      </nav>

      {menuOpen && (
        <div className="mobileMenu">
          <button aria-label="Close menu" onClick={() => setMenuOpen(false)}>
            <X />
          </button>
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      )}

      <section className="hero scene" id="home">
        <div className="grain" />
        <motion.div className="heroHalo" style={{ rotate: haloRotate }} />
        <div className="heroCopy">
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            Hyderabad Atelier
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.9 }}>
            ABHAYA
          </motion.h1>
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
            Tailoring Boutique
          </motion.h2>
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            Elegance Stitched For You
          </motion.span>
          <motion.div className="heroActions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
            <a href={appointmentLink} target="_blank" rel="noreferrer">Book Consultation <ArrowRight size={17} /></a>
            <a href="#collections">Explore Collection</a>
          </motion.div>
        </div>
        <motion.div className="heroImage" style={{ scale: heroScale }}>
          <motion.div
            className="heroSlide"
            key={heroSlides[heroSlide].image}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <Image src={heroSlides[heroSlide].image} alt={heroSlides[heroSlide].label} fill priority sizes="(max-width: 900px) 82vw, 34vw" />
          </motion.div>
          <motion.div
            className="heroSlideCaption"
            key={`${heroSlides[heroSlide].image}-caption`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span>{heroSlides[heroSlide].kicker}</span>
            <strong>{heroSlides[heroSlide].title}</strong>
          </motion.div>
          <div className="heroSlideControls" aria-label="Hero slideshow controls">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.image}
                className={heroSlide === index ? "active" : ""}
                aria-label={`Show ${slide.label}`}
                onClick={() => setHeroSlide(index)}
              />
            ))}
          </div>
        </motion.div>
        <div className="scrollCue">Scroll for the first fitting</div>
      </section>

      <section className="scene intro">
        <div className="introCopy">
          <motion.div className="sectionEyebrow" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.45 }}>
            The atelier begins with listening
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.45 }}>
            A fabric arrives as a possibility. Abhaya gives it posture, proportion, and a reason to be worn again.
          </motion.h2>
          <div className="atelierNotes">
            <span>01 Consultation</span>
            <span>02 Trial fitting</span>
            <span>03 Final drape</span>
          </div>
        </div>
        <div className="introVisuals" aria-hidden="true">
          {heroSlides.map((slide) => (
            <div key={slide.image}>
              <Image src={slide.image} alt="" fill sizes="(max-width: 900px) 28vw, 16vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="collections scene" id="collections">
        {looks.map((look, index) => (
          <motion.article
            className="look"
            key={look.title}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.35 }}
            transition={{ duration: 0.75 }}
          >
            <div className="lookImage">
              <Image src={look.image} alt={look.title} fill sizes="(max-width: 900px) 100vw, 52vw" />
            </div>
            <div className="lookText">
              <span>Scene {String(index + 1).padStart(2, "0")}</span>
              <h3>{look.title}</h3>
              <p>{look.copy}</p>
              <a href="#designer">View Collection <ArrowRight size={18} /></a>
            </div>
          </motion.article>
        ))}
      </section>

      <section className="services scene" id="services">
        <div>
          <p className="sectionEyebrow">Services with a couture temperament</p>
          <h2>Every piece is cut for the person, not the hanger.</h2>
        </div>
        <div className="serviceGrid">
          {services.map((service, index) => (
            <motion.div className="service" key={service.title} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.35 }} transition={{ delay: index * 0.035 }}>
              <Scissors size={22} />
              <span>{service.title}</span>
              <p>{service.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="designer scene" id="designer">
        <div className="designerPanel">
          <div className="designerCopy">
            <p className="sectionEyebrow">Outfit direction studio</p>
            <h2>Build a mood before the first stitch.</h2>
            <p>
              Choose a direction for neckline, sleeve, fabric, embroidery, and occasion. The board shifts like a private fitting note for your consultation.
            </p>
            <div className="optionGroups">
              {Object.entries(designerOptions).map(([key, values]) => (
                <div className="optionGroup" key={key}>
                  <span>{key}</span>
                  <div>
                    {values.map((value) => (
                      <button
                        key={value}
                        className={selection[key as keyof typeof selection] === value ? "active" : ""}
                        onClick={() => setSelection((current) => ({ ...current, [key]: value }))}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mannequinStage" aria-label="Live outfit preview">
            <div className="mirrorGlow" />
            <motion.div
              className="designerPreviewImage"
              key={selectionKey}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
            >
              <Image src={designerPreview.image} alt={designerPreview.label} fill sizes="(max-width: 900px) 92vw, 46vw" />
            </motion.div>
            <div className="designerPreviewCaption">
              <strong>{designerPreview.label}</strong>
              <span>
                {selection.neck} neck - {selection.sleeve} sleeve - {selection.fabric} - {selection.embroidery} - {selection.occasion}
              </span>
              <p>{designerPreview.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="gallery scene" id="gallery">
        <p className="sectionEyebrow">Gallery</p>
        <h2>Four frames from the house of Abhaya.</h2>
        <div className="masonry">
          {gallery.map((item, index) => (
            <button className="galleryItem" key={item.label} onClick={() => setLightbox(index)}>
              <Image src={item.image} alt={item.label} fill sizes="(max-width: 900px) 48vw, 25vw" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="story scene" id="about">
        <div className="storyText">
          <p className="sectionEyebrow">Boutique story</p>
          <h2>Measured by hand. Remembered by feeling.</h2>
          <p className="storyLead">From the first pin to the final press, every garment is treated like a scene: considered, fitted, and finished for the person wearing it.</p>
        </div>
        <div className="timeline">
          {["Consultation", "Pattern", "Trial", "Final Drape"].map((step, index) => (
            <motion.div key={step} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.45 }} transition={{ delay: index * 0.08 }}>
              <strong>{String(index + 1).padStart(2, "0")}</strong>
              <span>{step}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="testimonials scene">
        {testimonials.map((quote) => (
          <blockquote key={quote}>
            <div>{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
            "{quote}"
          </blockquote>
        ))}
      </section>

      <section className="contact scene" id="contact">
        <div className="contactCopy">
          <p className="sectionEyebrow">Visit the atelier</p>
          <h2>A quiet appointment, a thoughtful fitting, a piece made only for you.</h2>
        </div>
        <div className="contactVisual" aria-hidden="true">
          <Image src="/images/abhaya-peach-set.png" alt="" fill sizes="(max-width: 900px) 90vw, 34vw" />
        </div>
        <div className="contactCard">
          <a href="tel:+919849106966"><Phone /> 98491 06966</a>
          <a href={appointmentLink} target="_blank" rel="noreferrer"><Sparkles /> WhatsApp consultation</a>
          <p><Clock /> Open - Closes 8:30 pm</p>
          <p><MapPin /> Shop No 1-8, Bapu Bagh Colony Road, Krishna Nagar Colony, Ramgopalpet, Secunderabad, Hyderabad, Telangana 500003</p>
          <a className="mapButton" href="https://maps.google.com/?q=Abhaya+Tailoring+Boutique+Hyderabad">Open Map <ArrowRight size={17} /></a>
        </div>
      </section>

      <footer>
        <span>ABHAYA</span>
        <p>Tailoring Boutique - Elegance Stitched For You</p>
        <small>Lehenga - Blouse - Dresses - Saree Stitching - Custom Designs</small>
      </footer>

      <a className="mobileBook" href={appointmentLink} target="_blank" rel="noreferrer">
        <CalendarDays size={18} /> Book
      </a>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button aria-label="Close gallery"><X /></button>
          <button aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + gallery.length - 1) % gallery.length); }}><ChevronLeft /></button>
          <Image src={gallery[lightbox].image} alt={gallery[lightbox].label} width={1100} height={900} />
          <button aria-label="Next image" onClick={(event) => { event.stopPropagation(); setLightbox((lightbox + 1) % gallery.length); }}><ChevronRight /></button>
        </div>
      )}
    </main>
  );
}

