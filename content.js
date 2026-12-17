// Edit this file to update the website. Keep the quotes, commas, and brackets.
// Text is plain text. Separate paragraphs inside a story with \n\n.
window.siteContent = {
  name: "Nitin Kumar",
  tagline: "Research & a little beyond",
  introduction: "I am a final year Computer Science undergraduate at IIT Ropar and currently a research intern at Microsoft Research India (ReFoRM Team). I am interested in deep learning, Multimodal AI, their applications in varied domains and their evaluation.",
  about: "My research till now spans AI for Healthcare, molecular generation, graph learning, and evaluating frontier models for psychological constructs and general performance benchmarking. This is a place for my work, the things I make, and several things outside research which I am passionate about, in short, this is my life other than personal affairs.",
  email: "nitin.kumar.40320@gmail.com",
  // Use a path under assets/ or a public web URL. Leave empty to hide View CV.
  cvUrl: "assets/Nitin_Kumar_cv.pdf",
  links: [
    { label: "Email", url: "mailto:nitin.kumar.40320@gmail.com" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=qJGDkV8AAAAJ&hl=en" },
    { label: "GitHub", url: "https://github.com/nitin-kumar40320" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/nitin-kumar-453003287/" }
  ],
  education: {
    institution: "IIT Ropar",
    degree: "B.Tech. in Computer Science & Engineering",
    dates: "August 2023 – May 2027",
    detail: "GPA: 8.88 / 10 (By end of 6th semester)"
  },
  currentProjects: [
    { title: "Evaluating Retrieval models", context: "Microsoft Research India", description: "Working with the data augmentation and evaluations team to build a benchmark for evaluating internal architectures of retrieval models." },
    { title: "Usage of CBC blood test data for early Malignancy detection", context: "With Dr Sukrit Gupta · In collaboration with PGI Chandigarh", description: "Studying weakly supervised complete blood count (CBC) data for hematological malignancy analysis, with a focus on machine independent multicenter continual learning frameworks. Dataset and prominent model evaluations to be released soon." },
    { title: "AI for graph summarization", context: "With Dr Manish Kumar · IIT Ropar", description: "Exploring deep learning for graph summarization in static and dynamic graph settings. Demo paper submitted to ICDE 2027" }
  ],
  experience: [
    { title: "Microsoft Research India", role: "Research Sciences Intern", dates: "Nov 2026 – Present", description: "Data augmentation and evaluation benchmarks for internal models." },
    { title: "CNAI Lab, Ben-Gurion University of the Negev", role: "Research Intern · Dr Rami Puzis", dates: "Apr 2026 – Present", description: "Investigating latent psychological constructs in frontier models using adapted questionnaires with image and text stimuli, focusing on state–trait anxiety. Preparing work for ACL 2027." },
    { title: "Monash University", role: "Research Intern · Dr Abhinav Dhall", dates: "Jul – Oct 2026", description: "Studied deepfakes in medical imaging and the consistency of generated scans and radiology reports. Paper preprint available on arXiv." },
    { title: "IIT Delhi", role: "Research Intern · Dr Sandeep Kumar", dates: "May 2025 – June 2025", description: "Built bi-directional diffusion language model framework for biochemical compound generation and captioning tasks. Resulting work accepted at ACL 2026." }
  ],
  publications: [
    { title: "Fake-X-RayVerse: Detecting Subtle Anomalies and Fine-Grained Deepfakes in Medical Radiographs", authors: "Nitin Kumar, Devansh Arora, Anubhav Kataria, Nishant Rana, Deepander Singh Rathore, Sukrit Gupta, Abhinav Dhall", venue: "Arxiv 2026", status: "Preprint", url: "https://doi.org/10.48550/arXiv.2611.37000", description: "Evaluating multimodal Chest X-Ray deepfake generation methods along various dimensions- image-report coherence, pathology label fidelity, image distributional fidelity, and report quality." },
    { title: "BiMol-Diff: A Unified Diffusion Framework for Molecular Generation and Captioning", authors: "Aditya Hemant Shahane, Anuj Kumar Sirohi, Nitin Kumar, Devansh Arora, Prathosh AP, Sandeep Kumar", venue: "ACL 2026", status: "Accepted", url: "https://doi.org/10.18653/v1/2026.acl-long.1059", description: "A unified diffusion framework connecting molecular generation and captioning." },
    { title: "Does the Skeleton-Recall Loss Really Work?", authors: "Nitin Kumar, Devansh Arora, Sukrit Gupta", venue: "Arxiv 2025", status: "Preprint", url: "https://doi.org/10.48550/arXiv.2508.11374", description: "Investigating the balance between false positives and false negatives in image segmentation, with a focus on medical imaging." }
  ],
  teaching: [
    { title: "AI for Healthcare", detail: "Teaching Assistant · IIM Amritsar", dates: "Fall 2026" },
    { title: "Applied ML · BM616", detail: "Teaching Assistant · IIT Ropar", dates: "Spring 2026", url: "https://www.roparai.org/course-applied-ml" }
  ],
  // projects: [
  //   { title: "Prodigy", description: "A UI tool for deep-learning-based dynamic graph summarization, with graph metrics and visualizations.", url: "https://github.com/AyushTyagi2/Fully_Dynamic_Graph_Summarization" },
  //   { title: "Blue Moon Simulator", description: "An interactive, pipelined RISC-V simulator built with Flutter Web and WebAssembly.", url: "https://github.com/nitin-kumar40320/BlueMoon-Simulator", website: "https://riscv-simulator.vercel.app/" },
  //   { title: "Research paper classification", description: "Paper classification and conference recommendations using large language models and retrieval-augmented generation.", url: "https://github.com/nitin-kumar40320/Research-Paper-Classification" }
  // ],
  highlights: [
    "First prize · Hack-o-mania, IIT Ropar Techfest 2024",
    "Second prize · Code the Cosmos, IIT Hyderabad Techfest 2024",
    "Computer Vision Coordinator · Iota Cluster AI Club, IIT Ropar · 2024–2025",
    "Mentor · ISMP, IIT Ropar · 2024–2025"
  ],
  // Gallery entries: image and alt are required; everything else is optional.
  // Example to paste inside entries: [ ... ] below:
  // { image: "assets/images/cooking/my-dish.jpg", alt: "A bowl of homemade pasta",
  //   title: "Sunday pasta", date: "2026-12-06", caption: "A first attempt.",
  //   story: "A longer story goes here.\n\nAnd another paragraph." },
  galleries: [
    {
      id: "cooking", label: "Cooking", eyebrow: "Flavours of life", title: "From the kitchen",
      note: "A little space for things I cook, recipes I try, and what I learn along the way.", empty: "The first kitchen notes are still simmering.",
      entries: [
        { image: "assets/images/cooking/IMG20250512204251.jpg", alt: "Dumplings and golden cubes in a pot" },
        { image: "assets/images/cooking/IMG20250906221845.jpg", alt: "A plate of food arranged around a cup of dipping sauce" },
        { image: "assets/images/cooking/IMG20251017151252.jpg", alt: "A metal bowl filled with popcorn" },
        { image: "assets/images/cooking/IMG20261212132625.jpg", alt: "A thali with rice, puffed bread, and several small dishes" },
        { image: "assets/images/cooking/IMG_20241029_204543.jpg", alt: "A bowl of vegetables with carrot strips and chopsticks" },
        { image: "assets/images/cooking/IMG_20251018_182002.jpg", alt: "A round pizza with melted cheese and sliced toppings" },
        { image: "assets/images/cooking/IMG_20251206_160335.jpg", alt: "A plate with noodles, leafy greens, and scrambled eggs" },
        { image: "assets/images/cooking/IMG_20260102_165138.jpg", alt: "Noodles with dark, shredded toppings in a clear container" },
        { image: "assets/images/cooking/IMG_20260206_184910.jpg", alt: "A serving of sauced pasta on a pale plate" }
      ]
    },
    {
      id: "drawing", label: "Drawing", eyebrow: "On paper", title: "Lines & little ideas",
      note: "A place for drawings, sketches, crafts, and experiments of art.", empty: "A fresh page, for now. Sketches will find their way here.",
      entries: [
        { image: "assets/images/drawing/2ed9b2cdf30e6fb773b7e19d0792cf21.jpg", alt: "A discussion about finding time and attention to make art" },
        { image: "assets/images/drawing/31b8bbe99e7d84337e3265722d125b6c.jpg", alt: "A social media post about valuing the personal marks in your own art" },
        { image: "assets/images/drawing/IMG-20251121-WA0007.jpg", alt: "A small handmade model seen through a clear case" },
        { image: "assets/images/drawing/IMG-20251121-WA0008.jpg", alt: "A red and yellow model house with a blue roof" },
        { image: "assets/images/drawing/IMG-20251121-WA0010.jpg", alt: "A drawing of hands holding a flowering plant in front of Earth" },
        { image: "assets/images/drawing/IMG-20251121-WA0012.jpg", alt: "A handmade ship with black sails and a red hull" },
        { image: "assets/images/drawing/IMG20250414155351.jpg", alt: "A drawing of a blue and orange kingfisher" },
        { image: "assets/images/drawing/IMG_20230607_150058.jpg", alt: "A framed drawing of a colorful bird perched on a flowering branch" },
        { image: "assets/images/drawing/IMG_20240310_235216.jpg", alt: "A dark sketch of a roaring big cat" },
        { image: "assets/images/drawing/IMG_20241125_021623.jpg", alt: "A handwritten note beside sketches of a black-haired and a pink-haired character" },
        { image: "assets/images/drawing/IMG_20241218_145313.jpg", alt: "A drawing of a yellow-haired anime character surrounded by flames" },
        { image: "assets/images/drawing/IMG_20260324_233430.jpg", alt: "A flowering branch drawn alongside handwritten red text" },
        { image: "assets/images/drawing/IMG_20260330_222801.jpg", alt: "A horned figure drawn in ink beside a handwritten note" }
      ]
    }
  ],
  quoteBank: {
    label: "Quote bank", title: "Words to return to", note: "A collection of lines, ideas, and passages I want to keep close. Some in my own words, some borrowed from the net; some to reflect upon and some to remind what is important",
    // Example: { text: "Your own thought or a short attributed quote.", author: "Author", source: "Book or source", date: "2026-12-06" }
    // Image-only entries also work: { image: "assets/images/quotes/my-quote.jpg", alt: "The words in this quote image" }
    entries: [
      { image: "assets/images/quotes/021e82d6be2b5328c9d8d6ad5ac0eaa7.jpg", alt: "Red lettering about the difference between knowing and understanding" },
      { image: "assets/images/quotes/0b4fb9c323dde92270aaed66b542cf74.jpg", alt: "A post questioning whether value must be measured in numbers" },
      { image: "assets/images/quotes/0f5587f6be36f2a6e54c6e6f05832339.jpg", alt: "A quote card about owing yourself an apology" },
      { image: "assets/images/quotes/18a1eea83498fb4747271280d57b3023.jpg", alt: "A yellow quote card about how our actions affect us in return" },
      { image: "assets/images/quotes/2738bb0871b4f1947fbe772b3f6a771c.jpg", alt: "A quote about listening when someone says you hurt them" },
      { image: "assets/images/quotes/2aae8ab9e3920817b7bc2e2d7ef63014.jpg", alt: "A post comparing a phone screen with the world outside it" },
      { image: "assets/images/quotes/3230c443d4559c3d60133b23d77e4e51.jpg", alt: "Two images juxtaposing an outstretched hand and a skeletal hand" },
      { image: "assets/images/quotes/36fbde953e18b403945dbad19b15e7c2.jpg", alt: "A collection of posts about putting off appointments and travel" },
      { image: "assets/images/quotes/49974cc9abe0fc4d0a5b83b24a2f5f72.jpg", alt: "Elephant photos paired with a reminder that progress can be hard to see" },
      { image: "assets/images/quotes/594917bb269025a1170cd7a57213e15d.jpg", alt: "A quote on choosing peace over beauty, money, or status" },
      { image: "assets/images/quotes/598b466338b630f95efa25d423252762.jpg", alt: "A post reflecting on regret and fear of judgment" },
      { image: "assets/images/quotes/5b4451ec684eee0ff941ad4662018c9a.jpg", alt: "Red lettering about success feeling lonely without people to share it with" },
      { image: "assets/images/quotes/68039b00e74145b75c3767f2fd3cfd92.jpg", alt: "A post about taking feedback without taking it personally, above two film stills" },
      { image: "assets/images/quotes/78032dce38c46dacf06f1e9efe8dd244.jpg", alt: "A conversation about the effort and courage it takes to make friends" },
      { image: "assets/images/quotes/8b5f3f77edddcf1430a01223be03d17b.jpg", alt: "A yellow quote card reminding readers that good lives include bad days" },
      { image: "assets/images/quotes/9f4b0db074dd56fcd710066377b133d6.jpg", alt: "Red lettering comparing a slip after years of experience to biting your tongue while eating" },
      { image: "assets/images/quotes/IMG_20240915_021241.jpg", alt: "A quote attributed to Freud about repressed emotions resurfacing" },
      { image: "assets/images/quotes/IMG_20260416_214452.jpg", alt: "A quote about making time to live rather than always putting it off" },
      { image: "assets/images/quotes/IMG_20260617_181311.jpg", alt: "A quote about how learning a monster's story makes it seem human" },
      { image: "assets/images/quotes/IMG_20260802_100334.jpg", alt: "A brief reminder to keep moving forward" },
      { image: "assets/images/quotes/IMG_20261013_102252.jpg", alt: "A quote describing fear as wide but shallow" },
      { image: "assets/images/quotes/Screenshot_2026-04-23-12-06-01-59_40deb401b9ffe8e1df2f1cc5ba480b12.jpg", alt: "A quote attributed to Dostoevsky contrasting beauty with the feeling of love" },
      { image: "assets/images/quotes/Screenshot_2026-06-07-09-22-13-14_40deb401b9ffe8e1df2f1cc5ba480b12.jpg", alt: "A quote about facing the answer rather than finding it" },
      { image: "assets/images/quotes/Screenshot_2026-08-03-22-13-48-82_6012fa4d4ddec268fc5c7112cbb265e7.jpg", alt: "A short verse about meeting in dreams and sleeping a little longer" },
      { image: "assets/images/quotes/Screenshot_2026-11-07-11-28-57-64_40deb401b9ffe8e1df2f1cc5ba480b12.jpg", alt: "A black-and-white dinner scene with a line about preferring solitude to the wrong company" },
      { image: "assets/images/quotes/afe23779386fa721662720760a0d20fa.jpg", alt: "A short dialogue about surviving by becoming somebody else" },
      { image: "assets/images/quotes/bde134fd989538c2a92b6cc8c3b8fc24.jpg", alt: "An illustrated exchange between snails about God's long days and their short lives" },
      { image: "assets/images/quotes/cfcd5675610a9a8df915212e27491e01.jpg", alt: "A post challenging the expectation that one person can do everything every day" },
      { image: "assets/images/quotes/d00c0af4bdabea11b6245e74b6551310.jpg", alt: "A highlighted maxim about faults and the means used to conceal them" },
      { image: "assets/images/quotes/dc2a6a14aaffa4edc0917aeb4d503b0b.jpg", alt: "A quote about getting through situations that once seemed impossible" },
      { image: "assets/images/quotes/e03bf86b0ece82e3ba91dcbf29e7f76c.jpg", alt: "Red lettering asking whether you climb a mountain to be seen or to see the world" },
      { image: "assets/images/quotes/e417f2a70f463530b3ed505de29545d2.jpg", alt: "A two-panel comic questioning who we're comparing ourselves to when we feel behind" },
      { image: "assets/images/quotes/eefa204390cfab7877bf308c222bf33c.jpg", alt: "A quote contrasting happiness with the choice to be brave" }
    ]
  },
  story: {
    label: "Storybook", title: "A story taking shape", note: "A story in progress. It might unfold in panels, pictures, or prose. This is where its pages will live.",
    // Use assets/images/storybook/ for panels or pages. Entries appear in order.
    // Same format as gallery entries. The image is optional for text-only chapters.
    entries: []
  }
};
