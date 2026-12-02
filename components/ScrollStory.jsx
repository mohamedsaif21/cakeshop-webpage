"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const q = (selector) => gsap.utils.toArray(selector);
const first = (selector) => q(selector)[0];

export default function ScrollStory() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    let disposed = false;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const hero = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.06 });

        hero
          .from(".hero-word", {
            y: 26,
            scale: 0.92,
            autoAlpha: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
            stagger: 0.06,
          })
          .from(
            ".hero-sticker-fudgy, .hero-sticker-eggless, .hero-sub-inline-sticker",
            {
              scale: 0,
              autoAlpha: 0,
              duration: 0.55,
              ease: "back.out(2.1)",
              stagger: 0.09,
            },
            "-=0.35"
          )
          .from(".hero-sub", { y: 18, clipPath: "inset(0 100% 0 0)", autoAlpha: 0, duration: 0.6 }, "-=0.35")
          .from(".hero-desc", { y: 16, autoAlpha: 0, duration: 0.5 }, "-=0.35")
          .from(".hero-actions", { y: 16, autoAlpha: 0, duration: 0.5 }, "-=0.3")
          .from(".hero-rating-row", { y: 12, autoAlpha: 0, duration: 0.45 }, "-=0.28")
          .from(
            ".hero-panel",
            { scale: 0.92, autoAlpha: 0, duration: 0.65, ease: "back.out(1.3)" },
            "-=0.8"
          )
          .from(
            ".hero-cutout",
            { y: 30, scale: 0.9, autoAlpha: 0, duration: 0.7, ease: "back.out(1.4)" },
            "-=0.5"
          );

        const staggerIn = (targets, trigger, vars = {}) => {
          const items = q(targets);
          if (!items.length) return;

          gsap.from(items, {
            y: 26,
            autoAlpha: 0,
            duration: 0.65,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: first(trigger) || items[0],
              start: "top 86%",
              once: true,
            },
            ...vars,
          });
        };

        gsap.from(".about-squircle", {
          y: 28,
          autoAlpha: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: first("#about"), start: "top 84%", once: true },
        });
        staggerIn(".about-content > *", ".about-content", { y: 20, duration: 0.6, stagger: 0.07 });

        gsap.to(".dark-band-bg-wheat", {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: first(".dark-band-card"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        staggerIn(".builder-step-card, .builder-aside", ".builder-container", { y: 24, stagger: 0.1 });
        staggerIn(".collage-stage > *", ".collage-stage", { y: 28, duration: 0.65, stagger: 0.08 });
        staggerIn(".review-box", ".reviews-grid", { y: 24, duration: 0.65, stagger: 0.09 });
        gsap.from(".teal-band-card", {
          y: 26,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: first(".teal-band-card"), start: "top 86%", once: true },
        });
        staggerIn(".mosaic-tile", ".gallery-mosaic", { y: 24, duration: 0.65, stagger: 0.07 });
        staggerIn(".contact-card, .form-panel", ".contact-layout", { y: 24, duration: 0.7, stagger: 0.12 });
      }, document.body);

      return () => ctx.revert();
    });

    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      disposed = true;
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
