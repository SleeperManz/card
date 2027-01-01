/*
  EDIT ALL CONTENT AND LINKS IN THIS FILE.
  Image fields accept a relative path, e.g. "assets/avatar.png".
  Leave an image field empty ("") to keep its placeholder visible.
*/
const SITE_DATA = {
  commissionStatus: "COMMISSION OPEN!",
  artistName: "ZNAW",
  brandName: "SLEEPER MANZ",
  images: {
    background: "assets/znaw shop.webp",
    cover: "assets/ZNAW_Illustration_2.png",
    avatar: "assets/illust Z Koko cut.webp"
  },
  intro: "Hi there! I'm an artist and animator. You can check out my work here, and if you're interested, feel free to reach me on my social media for more art updates.",
  links: [
    { label: "VGEN", icon: "assets/icon-vgen.svg", url: "https://vgen.co/SleeperManz" },
    { label: "INSTAGRAM", icon: "assets/icon-instagram.svg", url: "https://www.instagram.com/sleepermanz_/" },
    { label: "YOUTUBE", icon: "assets/icon-youtube.svg", url: "https://www.youtube.com/@SleeperManz" },
    { label: "TIKTOK", icon: "assets/icon-tiktok.svg", url: "https://www.tiktok.com/@znaw_std" },
    { label: "X", icon: "assets/icon-x.svg", url: "https://x.com/SleeperManz_" },
    { label: "BEHANCE", icon: "assets/icon-behance.svg", url: "https://www.behance.net/sleepermanz_" },
    { label: "WEB", icon: "assets/icon-web.svg", url: "https://www.sleepermanz.web.id" }
  ],
  portfolio: [
    {
      title: "Animation",
      videoLabel: "Sleeper Manz Animation",
      videoUrl: "https://youtu.be/1eUArMLdbyI?si=KiEhtKvAa2pmQZxA",
      videoPlayer: true,
      items: []
    },
    {
      title: "Illustration",
      items: [
        { label: "Illustration 01", image: "assets/chibi rizky irvan.webp" },
        { label: "Illustration 02", image: "assets/char1 side2.webp" },
        { label: "Illustration 03", image: "assets/env3.webp" },
        { label: "Illustration 04", image: "assets/golshi.webp" },
        { label: "Illustration 05", image: "assets/hutao.webp" },
        { label: "Illustration 06", image: "assets/illustration.png" },
        { label: "Illustration 07", image: "assets/miku.webp" },
        { label: "Illustration 08", image: "assets/risu 1.webp" },
        { label: "Illustration 09", image: "assets/gang char chibi 2.webp" },
        { label: "Illustration 10", image: "assets/hero-01.webp" }
      ]
    },
    // {
    //   title: "Comic",
    //   items: [
    //     { label: "Comic 01", image: "" },
    //     { label: "Comic 02", image: "" },
    //     { label: "Comic 03", image: "" },
    //     { label: "Comic 04", image: "" },
    //     { label: "Comic 05", image: "" }
    //   ]
    // }
  ],
  paymentNote: "I take payment upfront. I do not work on unpaid commissions anymore. I will only do half-and-half payments for commissions over $100.",
  drawRules: [
    {
      title: "I Will Draw",
      text: "OC’s, characters, creatures, fanart, human-like characters, and furry. Add your preferred subjects here."
    },
    {
      title: "I Won’t Draw",
      text: "Anything I do not feel comfortable drawing, including NSFW. Feel free to ask first if you are unsure."
    }
  ],
  prices: [
    {
      title: "Character Illustration",
      type: "table",
      artwork: "character",
      columns: ["TYPE", "PRICE", "REVISION"],
      rows: [
        ["Head", "$35", "3"],
        ["Bust Up", "$45", "3"],
        ["Half Body", "$60", "3"],
        ["Knee Up", "$80", "3"],
        ["Full Body", "$100", "3"]
      ]
    },
    {
      title: "Environment Art",
      type: "list",
      rows: [
        ["Simple Background", "From $25"],
        ["Detailed Background", "From $70"],
        ["Environment Concept", "From $100"]
      ]
    },
    {
      title: "2D Animation",
      type: "list",
      rows: [
        ["GIF Animation", "From $35"],
        ["Character Animation", "From $70"],
        ["Motion Graphic", "From $70"],
        ["Short Animation", "From $130"]
      ]
    }
  ],
  pricingFootnote: "Final pricing depends on complexity, deliverables, timeline, and usage rights. Commercial projects are quoted separately.",
  commissionUrl: "#", // Replace with your commission form / VGen / email link.
  tos: {
    intro: "By submitting a commission request, you agree to these terms. Please read the information below before ordering.",
    alertTitle: "IMPORTANT!",
    alert: "NO CANCELLATION OF YOUR WAITLIST OR REQUEST! Your commission reserves a production slot. Make sure you are 100% certain before submitting. If you are unsure, send a DM first to clarify the details. Sudden cancellation may result in a ban or refusal of future work.",
    sections: [
      {
        title: "GENERAL & REQUIREMENTS",
        items: [
          "Send clear references and all desired details in the order form. I may decline requests that are not a good fit for my style.",
          "Illustration — YES: OC, fanart, human-like characters, and furry. NO: NSFW.",
          "Animation: Please provide the illustration and permission from the original artist to animate it. If you do not have one, I can create it as a separate paid service."
        ]
      },
      {
        title: "PAYMENTS & REFUNDS",
        items: [
          "All payments are handled through VGen.",
          "Work begins once the order is accepted. No refunds after work has started.",
          "Illustration: 100% upfront, or split into two installments for commissions over $100."
        ]
      },
      {
        title: "REVISIONS",
        items: [
          "2 free revisions; additional revisions incur an extra fee.",
          "Illustration: Small post-render edits are okay; larger changes may have an additional fee.",
          "Animation: No fixes or revisions after final delivery, except for Drive or file issues."
        ]
      },
      {
        title: "DELIVERY",
        items: [
          "Illustration: approximately 1–2 weeks.",
          "Animation: approximately 1–2 months.",
          "Timelines depend on queue and workload. Delays or extensions will be communicated in advance."
        ]
      },
      {
        title: "USAGE & RIGHTS",
        items: [
          "Personal use is included (social media posts, wallpapers, stream assets, and music videos are free with credit).",
          "Commercial use, merchandise, or profiting from the work requires the appropriate commercial license or fee.",
          "I retain the right to post finished work in my portfolio. An NDA fee is available for private commissions.",
          "Strictly NO AI or NFT usage."
        ]
      },
      {
        title: "COMMUNICATION",
        items: [
          "Contact me via VGen DM only. I will keep you updated throughout the process.",
          "If you need anything, feel free to reach out."
        ]
      }
    ],
    lastUpdated: "Last Update: Q4 2026"
  },
  footer: "© 2027 Sleeper Manz"
};
