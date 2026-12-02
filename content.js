/* ==========================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change the text between the quote marks, save, and refresh the page.
   Everything shown here is placeholder content. Replace it with your own.
   ========================================================================== */

const SITE = {
  // Your name or brand. It becomes the big headline.
  name: "Faith Kadiri",

  // A short label for what you do (shown in the browser tab).
  role: "AI video creator",

  // One or two sentences under your name on the first screen.
  tagline: "Ads, UGC and cinematic films made with AI and finished by hand.",

  // The menu buttons. Each one opens its own page.
  // "id" must match the page's own name (work, about, contact).
  pages: [
    { id: "work",    label: "Work",    href: "work.html" },
    { id: "about",   label: "About",   href: "about.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ],

  // The email people click to contact you.
  email: "faithkadiri89@gmail.com",

  // The video that plays behind your name. Keep it muted, short and under 2 MB.
  heroVideo: "media/hero/hero.mp4",

  // A still image shown while the hero video loads (optional).
  heroPoster: "media/hero/hero-poster.jpg",

  // The clips that pop in during the opening animation (5 to 8 works best).
  // Trim each one to 2 or 3 seconds so the page loads fast.
  introClips: [
    "media/intro/intro-1.mp4",
    "media/intro/intro-2.mp4",
    "media/intro/intro-3.mp4",
    "media/intro/intro-4.mp4",
    "media/intro/intro-5.mp4",
    "media/intro/intro-6.mp4"
  ],

  // The scrolling strip under the first screen. List the tools you use.
  tools: ["HeyGen", "Runway", "Kling", "Veo", "Midjourney", "CapCut", "ElevenLabs"],

  // The "about" section.
  about: "I make ads, UGC and short films with AI, then edit them by hand until they feel like someone shot them.",
  services: [
    { title: "AI video ads", text: "Short product ads for brands and agencies, sized for Reels, TikTok and YouTube." },
    { title: "UGC with AI creators", text: "Talking-head and testimonial videos without booking a shoot." },
    { title: "Cinematic edits", text: "Story-led clips with sound, colour and pacing worked out shot by shot." }
  ],

  // The buttons at the bottom. Add or remove lines as you like.
  socials: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "TikTok", url: "https://tiktok.com/" },
    { label: "YouTube", url: "https://youtube.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" }
  ]
};

/* YOUR FOLDERS. Each one gets its own page and its own link, with a Share button.
   They match the folders in your Google Drive.

   id      : a short name with no spaces. It becomes the page link: folder.html?f=ID
   title   : the name shown on the site
   blurb   : one line under the title
   preview : a short clip that plays on the folder card when someone hovers it (optional)
   drive   : the link to the Drive folder (optional, for your own reference) */
const FOLDERS = [
  { id: "promotional", preview: "media/previews/vitaglow.mp4", title: "Promotional AI Video", blurb: "Ads and promo videos made with AI.", drive: "https://drive.google.com/drive/folders/1fgZno0GZqmMBFkkmL54Fu05wrCqonuBB" },
  { id: "avatar-animation", preview: "media/previews/animation.mp4", title: "AI Avatar & Animation", blurb: "AI presenters, character consistency and animated stories.", drive: "https://drive.google.com/drive/folders/1e_rtSXuFeKaWifpwwQaMjwdEWvN64lmS" },
  { id: "music-video", preview: "media/previews/music-video.mp4", title: "AI Music Video", blurb: "Music videos and anime scenes made with AI.", drive: "https://drive.google.com/drive/folders/1irynjHV9nURem9Lu3luusA4atK-PDai6" },
  { id: "ugc-samples", preview: "media/previews/cinematic.mp4", title: "AI UGC Samples", blurb: "UGC, product and cinematic samples.", drive: "https://drive.google.com/drive/folders/1u5xgEhGcF3pFSdjUvJlCptxVM-kCGi5H" },
  { id: "video-editing", preview: "media/previews/video-editing.mp4", title: "AI Video Editing", blurb: "Video editing across different industries.", drive: "https://drive.google.com/drive/folders/1rFWb7zb7S7CGPCfvbUaIw2tLUiO5DZQD" },
  { id: "ai-video-samples", preview: "media/previews/ai-video-samples.mp4", title: "AI Video Samples", blurb: "More AI video samples.", drive: "https://drive.google.com/drive/folders/1-YJYdHw4UFwsy6igndYz_2TykmRcak1R" }
];

/* ONE BLOCK PER VIDEO. To add a video, copy a block, paste it below the last one
   (keep the comma between blocks) and change the details.

   folder   : the id of one of the FOLDERS above
   title    : the name shown on the card
   section  : a small heading inside the folder page (optional, like a Drive subfolder)
   video    : paste a Google Drive, YouTube or Vimeo link, or a file path like "media/full/my-video.mp4"
              (Drive videos must be shared as "Anyone with the link can view")
   preview  : a short clip that plays on hover (optional; cards without one show a coloured tile)
   thumb    : a still image for the card (optional; Drive videos use their own Drive thumbnail by default)
   vertical : true if the video is vertical, like 9:16 (optional)
   featured : true to show it on the home page under "Latest work" (optional) */
const PROJECTS = [
  { folder: "promotional", title: "UGC review ad", preview: "media/previews/orange.mp4", video: "media/full/orange.mp4", featured: true, vertical: true },
  { folder: "promotional", title: "VitaGlow supplement ad", preview: "media/previews/vitaglow.mp4", video: "media/full/vitaglow.mp4", vertical: true, featured: true },
  { folder: "promotional", title: "HeyGen marketing explainer", preview: "media/previews/heygen.mp4", video: "media/full/heygen.mp4", vertical: true },
  { folder: "promotional", title: "Luxury real estate ad", video: "https://drive.google.com/file/d/1JM-wtzyGohCCK1WlDkyLRux5aasl_aMN/view", featured: true },
  { folder: "promotional", title: "AI video ads for agencies", video: "https://drive.google.com/file/d/13tvTBorXyg3VFiXJOfmUE_mqDOwEw6UJ/view" },
  { folder: "promotional", title: "Skincare promo", video: "https://drive.google.com/file/d/1GOT2ygmz_XPgfic_mRRYDI8IVEOdzY0o/view" },
  { folder: "avatar-animation", title: "AI avatar presenter", preview: "media/previews/avatar.mp4", video: "media/full/avatar.mp4", featured: true },
  { folder: "avatar-animation", title: "Animated story scene", preview: "media/previews/animation.mp4", video: "media/full/animation.mp4", vertical: true, featured: true },
  { folder: "avatar-animation", title: "Office conversation", video: "https://drive.google.com/file/d/14GDU0DZ3lrb3x2G281QBjNK7x-swOH9r/view" },
  { folder: "avatar-animation", title: "AI video clip", video: "https://drive.google.com/file/d/1xbEkJ1b2NNMVAnUcen8SpHh18zKZuwYc/view" },
  { folder: "avatar-animation", title: "Character consistency ad", video: "https://drive.google.com/file/d/127aN_b2QbmfAKPmfNP0izK7mTWTffvKk/view" },
  { folder: "avatar-animation", title: "AI avatar clip 03", video: "https://drive.google.com/file/d/14m0qJimfiFZw2wL8yhB4KalovtymXm_a/view" },
  { folder: "avatar-animation", title: "Music video (2D)", section: "2D animation", video: "https://drive.google.com/file/d/1dPQxTjdUhRKd1k-roySE220V8-J-z-cx/view" },
  { folder: "avatar-animation", title: "2D character consistency", section: "2D animation", video: "https://drive.google.com/file/d/1POemhQbFvWuSGaf-wMpYF0quJHRulyBf/view" },
  { folder: "music-video", title: "Music video 1", video: "https://drive.google.com/file/d/1TE2IZ6gGJSlxc4agcJgK2YgPVaYk3JzI/view" },
  { folder: "music-video", title: "Music video 2", preview: "media/previews/music-video.mp4", video: "https://drive.google.com/file/d/1rg1mISkGpY4P7313SeKZZhuUa3iYVLt6/view", featured: true },
  { folder: "music-video", title: "Music video 3", video: "https://drive.google.com/file/d/1VmRhUDv30pLakKdDcgYJaof5f4VxNhI3/view" },
  { folder: "music-video", title: "Anime scene 1", section: "Anime", video: "https://drive.google.com/file/d/138E5Wttvzh5VGY2_nCzAm9pIPG5fMa2X/view" },
  { folder: "music-video", title: "Anime scene 2", section: "Anime", video: "https://drive.google.com/file/d/12Lq9cTEwrGRdShicG0r20vJpP0BH-LXP/view" },
  { folder: "music-video", title: "Anime scene 3", section: "Anime", video: "https://drive.google.com/file/d/1SV-CoIqa7OCPkm-Ubm6crx5EoLLeRo5x/view" },
  { folder: "music-video", title: "Anime scene 4", section: "Anime", video: "https://drive.google.com/file/d/1OW1_xyqvMBOSYj11W69-29rNCTfbRtjJ/view" },
  { folder: "ugc-samples", title: "AI cinematic sample", preview: "media/previews/cinematic.mp4", video: "media/full/cinematic.mp4", featured: true },
  { folder: "ugc-samples", title: "AI incident sample", video: "https://drive.google.com/file/d/15SUoq55pWv-eUWm90OEmBGN9o3l9p9VT/view" },
  { folder: "ugc-samples", title: "AI UGC product sample", video: "https://drive.google.com/file/d/1HQQOKS3i2rO53kFki1TNhQRnk0MBeV1Z/view" },
  { folder: "ugc-samples", title: "AI UGC sample", video: "https://drive.google.com/file/d/1EyuK-jdJavWYpPQ8SIb4YUjRJVGkheku/view" },
  { folder: "video-editing", title: "UGC car ad", section: "eCommerce brand", video: "https://drive.google.com/file/d/12F3Fn7gP32TXcElunRfACrRFyHkVIUbn/view" },
  { folder: "video-editing", title: "Supplement brand sample", section: "eCommerce brand", video: "https://drive.google.com/file/d/196VOkOuzGXRDFauONbp-1Vl7nhFuXc2r/view" },
  { folder: "video-editing", title: "UGC orange background", section: "eCommerce brand", video: "https://drive.google.com/file/d/1ip3O-lBAGfFc9ycUWk3eC_YULNYQeaig/view" },
  { folder: "video-editing", title: "AI video ads for agency", section: "eCommerce brand", video: "https://drive.google.com/file/d/1SZ3X3p33_W0PnPG1yNJhZmbapzfI2Lnb/view" },
  { folder: "video-editing", title: "AI video editing sample", section: "eCommerce brand", video: "https://drive.google.com/file/d/1PhS0-5M3bqPH8V7EnmgzneMKHqvgYAdm/view" },
  { folder: "video-editing", title: "UGC lipstick ad", section: "eCommerce brand", video: "https://drive.google.com/file/d/1l2I8YfBKgVC_hAYTJY611ILX99dAAQ_y/view" },
  { folder: "video-editing", title: "Finished demo video", section: "eCommerce brand", video: "https://drive.google.com/file/d/1in_2bT72gJT1DP5TRUs0TOil0c47C1ZB/view" },
  { folder: "video-editing", title: "Fitness social media video", section: "Brand and app edits", video: "https://drive.google.com/file/d/1kiYyPGUt0neiKqquz4qXUfJkJGywVSiO/view" },
  { folder: "video-editing", title: "Perfume brand", section: "Brand and app edits", video: "https://drive.google.com/file/d/1JJpNFN-0JUjt9-L_PsCVxDhFk6EqAUl2/view" },
  { folder: "video-editing", title: "Lipstick brand", section: "Brand and app edits", video: "https://drive.google.com/file/d/1IBbtSv285gHcX6AuYN9bMk8E-hq_MsXg/view" },
  { folder: "video-editing", title: "Jewelry", section: "Brand and app edits", video: "https://drive.google.com/file/d/1eY-RhaQnBKALTHiHX6nhzf03Ay8Xiqwx/view" },
  { folder: "video-editing", title: "App video", section: "Brand and app edits", video: "https://drive.google.com/file/d/1PPBHbwocnIBN62lPamXcILbkMuFFFTMw/view" },
  { folder: "video-editing", title: "Christian video", section: "Brand and app edits", video: "https://drive.google.com/file/d/1i00uaWLsOciffgxeaGcYJwcZBiqRBpyw/view" },
  { folder: "video-editing", title: "Podcast video edit", section: "Podcast", video: "https://drive.google.com/file/d/1-xSbihR1SiWbP1OIi7Kr4-C-glGsC754/view" },
  { folder: "video-editing", title: "Podcast session 1", section: "Podcast", video: "https://drive.google.com/file/d/1WUwDZM0RZGGY1AYY4mjmTBB4FwkH8Eah/view" },
  { folder: "video-editing", title: "Podcast session 2", section: "Podcast", video: "https://drive.google.com/file/d/1KQ4DZ__nz_HygyXzsDDHNB78iWn8HUmZ/view" },
  { folder: "video-editing", title: "The breakthrough moment", section: "Podcast", video: "https://drive.google.com/file/d/1Az-v1Tr0W7R1scbGiER_SQJMvqKW3ELx/view" },
  { folder: "video-editing", title: "Project Belac storytelling", section: "Storytelling", video: "https://drive.google.com/file/d/1clpahoK8mm9887anxUw9G9RB2Ou3PkMr/view" },
  { folder: "video-editing", title: "Storytelling video", section: "Storytelling", video: "https://drive.google.com/file/d/1ZLG6-QLHpD_X3AM-sxlTygm1ZO9SH-Dn/view" },
  { folder: "video-editing", title: "E-learning explainer", section: "E-learning", preview: "media/previews/video-editing.mp4", video: "https://drive.google.com/file/d/14e8nM2qJwflozNQLAhbgxf3qUxlpM2Y7/view", featured: true },
  { folder: "video-editing", title: "Jewelry UGC", section: "UGC editing", video: "https://drive.google.com/file/d/1kE4d7w34PAy9WXsxD4-PRuiEG1YDEJJg/view" },
  { folder: "video-editing", title: "App demo (UGC)", section: "UGC editing", video: "https://drive.google.com/file/d/17jrlTdWLCH-rCUkR8EGWvR14N5wFOu5B/view" },
  { folder: "ai-video-samples", title: "AI video ad", video: "https://drive.google.com/file/d/1Iih7gP9eI3p6hzQvHc1s9NDCd1-DGGV1/view" }
];

/* HOME PAGE EXTRAS. These feed the sections under the spinning cylinder.
   Change the words, keep the quote marks and commas. */
const HOME = {
  // The big numbers. {videos}, {folders} and {tools} fill themselves in.
  stats: [
    { value: "{videos}",  label: "Videos on this site" },
    { value: "{folders}", label: "Kinds of work" },
    { value: "{tools}",   label: "AI tools I use" }
  ],

  // "How a project moves": the steps from idea to finished video.
  stepsTitle: "How a project moves",
  steps: [
    { title: "Brief",    text: "You send the idea, any references and your deadline." },
    { title: "Generate", text: "I make the first shots, avatars and scenes with AI tools." },
    { title: "Edit",     text: "I cut, add captions, sound and colour until it feels finished." },
    { title: "Deliver",  text: "You get the final video in the sizes you need, ready to post." }
  ],

  // "Find your kind of video": uses your FOLDERS above, nothing to edit.

  // Client words. Add real ones only. While this list is empty the section stays hidden.
  // Example: { quote: "She turned my idea into a great ad.", name: "Client name", role: "Brand or job title" }
  testimonials: [],

  // Questions people ask before hiring you. Check every answer is true for you.
  faqTitle: "Before you brief me",
  faq: [
    { q: "How long does a video take?", a: "It depends on the length and style. Tell me your deadline in the brief and I will confirm what is possible before we start." },
    { q: "Can I send my own footage or brand files?", a: "Yes. Logos, product photos, scripts and raw clips can all be mixed into the video." },
    { q: "What do I get at the end?", a: "The finished video file in the sizes you need, such as vertical for Reels and TikTok or wide for YouTube." },
    { q: "Where are you based?", a: "I work remotely from Nigeria with clients anywhere." }
  ],

  // The brief form at the bottom.
  briefTitle: "Start the brief.",
  briefText: "Tell me about your video. The form opens an email to me with your answers filled in.",
  location: "Nigeria, working worldwide",
  replyTime: "Within 1 business day"
};
