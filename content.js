// Edit this file to update the website. Keep the quotes, commas, and brackets.
// Text is plain text. Separate paragraphs inside a story with \n\n.
window.siteContent = {
  name: "Nitin Kumar",
  tagline: "Research & a little beyond",
  introduction: "I am a final year Computer Science undergraduate at IIT Ropar and currently a research intern at Microsoft Research India (ReFoRM Team). I am interested in deep learning, Multimodal AI, their applications in varied domains and their evaluation.",
  about: "My research till now spans AI for Healthcare, molecular generation, graph learning, and evaluating frontier models for psychological constructs and general performance benchmarking. This is a place for my work, the things I make, and several things outside research which I am passionate about, in short, this is my life other than personal affairs.",
  email: "nitin.kumar.40320@gmail.com",
  // Paste your public Google Drive viewing link here. Leave empty to hide View CV.
  cvUrl: "",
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
    { title: "Does the Skeleton-Recall Loss Really Work?", authors: "Nitin Ku mar, Devansh Arora, Anubhav Kataria, Nishant Rana, Deepander Singh Rathore, Sukrit Gupta, Abhinav Dhall", venue: "Arxiv 2026", status: "Preprint", url: "https://doi.org/10.48550/arXiv.2508.11374", description: "Evaluating multimodal Chest X-Ray deepfake generation methods along various dimensions- image-report coherence, pathology label fidelity, image distributional fidelity, and report quality." },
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
    { id: "cooking", label: "Cooking", eyebrow: "Flavours of life", title: "From the kitchen", note: "A little space for things I cook, recipes I try, and what I learn along the way.", empty: "The first kitchen notes are still simmering.", entries: [] },
    { id: "drawing", label: "Drawing", eyebrow: "On paper", title: "Lines & little ideas", note: "A place for drawings, sketches, crafts, and experiments of art.", empty: "A fresh page, for now. Sketches will find their way here.", entries: [] }
  ],
  quoteBank: {
    label: "Quote bank", title: "Words to return to", note: "A collection of lines, ideas, and passages I want to keep close. Some in my own words, some borrowed from the net; some to reflect upon and some to remind what is important",
    // Example: { text: "Your own thought or a short attributed quote.", author: "Author", source: "Book or source", date: "2026-12-06" }
    // Image-only entries also work: { image: "assets/images/quotes/my-quote.jpg", alt: "The words in this quote image" }
    entries: []
  },
  story: {
    label: "Storybook", title: "A story taking shape", note: "A story in progress. It might unfold in panels, pictures, or prose. This is where its pages will live.",
    // Use assets/images/storybook/ for panels or pages. Entries appear in order.
    // Same format as gallery entries. The image is optional for text-only chapters.
    entries: []
  }
};
