import gsap from "gsap"

import { ScrollTrigger } from "gsap/ScrollTrigger"

import { Draggable } from "gsap/Draggable"
import { InertiaPlugin } from "gsap/InertiaPlugin"

gsap.registerPlugin(Draggable, InertiaPlugin)

gsap.registerPlugin(ScrollTrigger)

export function gsapAnimations() {

gsap.timeline({
  defaults: { ease: "none" }, // même chose que linear
  scrollTrigger: {
    trigger: ".scene",
    start: "top top",    // dès le premier coup de molette
    end: "bottom top",   // jusqu'à ce que la scène sorte par le haut
    scrub: true
  }
})
  .to("#fond",       { yPercent: 50 })        // loin : descend beaucoup
  .to("#milieu",     { yPercent: 25 }, "<")   // 👈 en même temps que le précédent
  .to("#avant-plan", { yPercent: 5 },  "<")   // proche : descend peu





  gsap.fromTo("#ballon-1",
    {
      y: "200", 
      opacity: 1
    },
    {
      y: "-500vh", 
      opacity: 1,
      duration: 10,  
      scrollTrigger: {
        trigger: ".scene", 
        start: "top 60%",
        markers: true,
        toggleActions: "restart none restart none",
      }
    }
  )

gsap.fromTo("#ballon-2",
    {
      y: "200", 
      opacity: 1,
      x: "50vw",
    },
    {
      y: "-500vh", 
      opacity: 1,
      duration: 9,  
      scrollTrigger: {
        trigger: ".scene", 
        start: "top 60%",
        markers: true,
        toggleActions: "restart none restart none",

      }
    }
  )


  // JEU

    Draggable.create("#lapin", {
    type: "x,y",           // options : "x", "y" et ou "rotation"
    bounds: ".graggable-objects",        // ne sort pas de cette zone
    inertia: true          // glisse un peu après le lâcher (InertiaPlugin)
  });

      Draggable.create("#chat", {
    type: "x,y",           // options : "x", "y" et ou "rotation"
    bounds: ".graggable-objects",        // ne sort pas de cette zone
    inertia: true          // glisse un peu après le lâcher (InertiaPlugin)
  });

      Draggable.create("#glib-object", {
    type: "x,y",           // options : "x", "y" et ou "rotation"
    bounds: ".graggable-objects",        // ne sort pas de cette zone
    inertia: true          // glisse un peu après le lâcher (InertiaPlugin)
  });
}


gsap.to(".contenu", {
  xPercent: -285, // 4 panneaux : on recule de 3 panneaux sur 4, soit 75 %
  ease: "none", // identique à linear
  scrollTrigger: {
    trigger: ".section",
    start: "top top",
    end: "+=6666", // l'animation termine quand 3333px ont été scrollé
    pin: true, 
    scrub: 1,
    markers: true,
  },
});
