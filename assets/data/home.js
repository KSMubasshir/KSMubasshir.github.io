/* Home page content — edit this file to update the hero, about text, and artifact cards.
   "paragraphs", "meta", and "bullets" may contain inline HTML links. */
const HOME_DATA = {
  "social": [
    { "label": "LinkedIn", "url": "https://www.linkedin.com/in/kazi-samin-mubasshir/", "domain": "linkedin.com" },
    { "label": "Twitter", "url": "https://twitter.com/MubasshirSamin", "domain": "twitter.com" },
    { "label": "GitHub", "url": "https://github.com/KSMubasshir", "domain": "github.com" },
    { "label": "CV", "url": "cv.html", "icon": "doc" }
  ],
  "roles": [
    {
      "org": " Ph.D. Candidate, Purdue University (Fall '22 – Spring '27)",
      "detail": "Graduate Research Assistant (Fall '22 – Fall '24, Spring '26, Fall '26) <br> Graduate Teaching Assistant (Spring '25, Fall '25) <br> Department of Computer Science",
      "domain": "purdue.edu", "logo": "P", "logoColor": "#b1810b"
    },
    {
      "org": "Applied Scientist Intern, AWS (Summer '24, '25, '26)",
      "detail": "Security Analytics and AI Research (SAAR), Boston, MA (Summer '24, '25)<br>Security, Search and Observability, New York, NY (Summer '26)",
      "domain": "aws.amazon.com", "logo": "aws", "logoColor": "#ff9900"
    }
  ],
  "sections": [
    {
      "heading": "About Me",
      "paragraphs": [
        "I am a Ph.D. candidate in the Department of Computer Science at <a href=\"https://www.purdue.edu/\">Purdue University</a>. I started my Ph.D. in Fall '22 under the supervision of Professor <a href=\"https://www.cs.purdue.edu/homes/bertino/\">Elisa Bertino</a>. My expected graduation date is July 2027.",
        "My research focuses on network and systems security, particularly on understanding emerging security threats and developing practical defenses for complex, interconnected systems. I combine network security, machine learning, and large-scale data analysis to build scalable, trustworthy security solutions that integrate into existing infrastructures without disrupting operations.",
        "Beyond research, I enjoy building open-source software and practical tools that address everyday challenges. I created <a href=\"https://offline-tex-editor.github.io/\">Offline TeX Editor</a>, an open-source, local-first LaTeX editor designed to simplify academic and technical writing (see my <a href=\"projects.html\">projects</a>).",
        "I also contribute to my community as a teaching assistant and graduate student mentor in Purdue CS. My broader goal is to bridge academia and industry, translating research and technological innovations into practical solutions that make digital systems more secure, reliable, and accessible."
      ]
    },
    {
      "heading": "Research Interests",
      "paragraphs": [
        "My research interests lie at the intersection of network and systems security and machine learning. I study how adversaries exploit complex, interconnected systems, from wireless and cellular networks to large-scale distributed and cloud infrastructures, and I build data-driven defenses that remain practical to deploy in real environments.",
        "My work spans attack detection and defense for next-generation networks, AI for security, and the security of emerging AI systems, including agentic AI. I am particularly interested in using foundation models and retrieval-augmented generation (RAG) for protocol analysis, vulnerability detection, and automated threat intelligence; LLM-powered security analytics for cloud-scale systems; and federated, privacy-preserving learning for security. Looking ahead, I also want to explore mobile and on-device security."
      ]
    }
  ],
  "artifacts": [
    {
      "title": "SPEC5G",
      "meta": "<a href=\"https://github.com/SysNetS/SPEC5G\">github.com/SysNetS/SPEC5G</a>"
    },
    {
      "title": "FBSDetector",
      "bullets": [
        "Website: <a href=\"https://fbsdetector.github.io/\">fbsdetector.github.io</a>",
        "GitHub: <a href=\"https://github.com/SysNetS/fbsdetector\">github.com/SysNetS/fbsdetector</a>",
        "<a href=\"https://advancedwireless.org/outreach/fake-base-station-detection-research-on-powder/\">News in Platforms for Advanced Wireless Research</a>",
        "<a href=\"https://www.cs.purdue.edu/news/articles/2023/researchers-uncover-fake-base-stations-in-cellular-networks-using-machine-learning.html\">News in Purdue Computer Science</a>"
      ]
    }
  ]
};
