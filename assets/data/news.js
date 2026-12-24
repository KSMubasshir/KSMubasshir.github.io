/* Recent news data — edit this file to add/update items (newest first).
   "year" drives the filter chips and collapsible groups; "text" may contain inline HTML links.
   "tag" renders as a colored chip; valid tags: paper, talk, conference, pc, service, award,
   internship, milestone, media, project (see NEWS_TAGS in render.js / .ntag- styles in style.css). */
const NEWS_DATA = [
  { "date": "Dec 2026", "year": 2026, "tag": "pc",         "text": "Invited to serve on the Program Committee of the 57th Annual IEEE International Conference on Dependable Systems and Networks (DSN) 2027!" },
  { "date": "Nov 2026", "year": 2026, "tag": "project",    "text": "Developed and launched <a href=\"https://offline-tex-editor.github.io/\">Offline TeX Editor</a>, an open-source LaTeX editor that runs fully offline in your browser." },
  { "date": "Oct 2026", "year": 2026, "tag": "paper",      "text": "Our paper from my Summer '25 AWS Applied Scientist internship, <a href=\"https://arxiv.org/abs/2612.29935\">Does the LLM Earn Its Place? Benchmark Validity and a Deployable Cascade for LLM-Based CVE Triage</a>, was accepted at the Workshop on AI for Cyber Threat Intelligence (<a href=\"https://waiti-workshop.github.io/\">WAITI</a>) 2026, co-located with ACSAC 2026!" },
  { "date": "Jun 2026", "year": 2026, "tag": "pc",         "text": "Invited to serve on the Program Committee of the USENIX Security Symposium 2027!" },
  { "date": "Jun 2026", "year": 2026, "tag": "conference", "text": "Accepted to the <a href=\"https://aisummit.acm.org/\">ACM AI Summit</a> Doctoral Consortium 2026 in Atlanta, Georgia!" },
  { "date": "May 2026", "year": 2026, "tag": "internship", "text": "Returned to Amazon Web Services (AWS) as an Applied Scientist Intern for Summer '26, this time in New York!" },
  { "date": "May 2026", "year": 2026, "tag": "milestone",  "text": "Passed my preliminary exam and officially became a Ph.D. candidate!" },
  { "date": "Apr 2026", "year": 2026, "tag": "pc",         "text": "Invited to serve on the Program Committee of the International Symposium on Research in Attacks, Intrusions and Defenses (RAID) 2026!" },
  { "date": "Dec 2025", "year": 2025, "tag": "paper",      "text": "VWAttacker accepted to INFOCOM!" },
  { "date": "Nov 2025", "year": 2025, "tag": "service",    "text": "Started working as Web Chair for NextG-Sec 2026, co-located with ACNS 2026." },
  { "date": "Aug 2025", "year": 2025, "tag": "talk",       "text": "Presented <a href=\"https://fbsdetector.github.io/\">FBSDetector</a> at the 34th USENIX Security Symposium in Seattle!" },
  { "date": "Jul 2025", "year": 2025, "tag": "award",      "text": "Received Purdue College of Science Graduate Student Travel Grant and USENIX Student Grant to attend USENIX Security '25!" },
  { "date": "May 2025", "year": 2025, "tag": "internship", "text": "Returned to Amazon as an Applied Scientist Intern!" },
  { "date": "Jan 2025", "year": 2025, "tag": "paper",      "text": "<a href=\"https://arxiv.org/pdf/2401.04958\">FBSDetector</a> accepted to USENIX!" },
  { "date": "May 2024", "year": 2024, "tag": "internship", "text": "Started Summer Internship at Amazon!" },
  { "date": "Nov 2023", "year": 2023, "tag": "conference", "text": "Attended IJCNLP-AACL 2023 in Bali, Indonesia." },
  { "date": "Sep 2023", "year": 2023, "tag": "paper",      "text": "<a href=\"https://arxiv.org/pdf/2301.09201.pdf\">SPEC5G</a> has been accepted to IJCNLP-AACL 2023!" },
  { "date": "Jul 2023", "year": 2023, "tag": "media",      "text": "Purdue CS featured our work! <a href=\"https://www.cs.purdue.edu/news/articles/2023/researchers-uncover-fake-base-stations-in-cellular-networks-using-machine-learning.html\">[link]</a>" },
  { "date": "Jul 2023", "year": 2023, "tag": "media",      "text": "Platforms for Advanced Wireless Research published news about our work! <a href=\"https://advancedwireless.org/outreach/fake-base-station-detection-research-on-powder/\">[link]</a>" },
  { "date": "Jun 2023", "year": 2023, "tag": "conference", "text": "Attended <a href=\"https://www.younggladiators.net/\">Young Gladiators</a>‑2023, Northeastern University, Boston." },
  { "date": "May 2023", "year": 2023, "tag": "conference", "text": "Attended the Midscale Experimental Research Infrastructure Forum (<a href=\"https://sites.google.com/a/us-ignite.org/merif-workshop-2020/2023-workshop/\">MERIF</a>) 2023 workshop at Boston University, Center for Computing &amp; Data Sciences." },
  { "date": "Sep 2022", "year": 2022, "tag": "conference", "text": "Attended AI-EDGE Annual Meeting." },
  { "date": "Aug 2022", "year": 2022, "tag": "milestone",  "text": "Started my Ph.D. at Purdue University!" }
];
