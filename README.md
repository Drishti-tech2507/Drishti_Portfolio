# Drishti Chopra | Portfolio

Personal portfolio website of **Drishti Chopra**, a Computer Science Engineering student at VIT Bhopal University specializing in Cybersecurity and Digital Forensics. The site presents my projects, experience, skills, certifications and achievements, with an interactive "port scan" terminal for browsing skills.

**Live site:** https://drishti-chopra-portfolio.onrender.com/

## Features

- Single-page, responsive layout (desktop, tablet and mobile)
- Mobile navigation menu with keyboard support (Escape closes it)
- Interactive skills terminal styled as an `nmap` scan, with filters for build, break, cloud and design
- Sections for About, Skills, Experience, Projects, Achievements, Certifications and Contact
- Downloadable resume (PDF)
- Accessible markup: semantic HTML, ARIA labels, visible focus states and reduced-motion support
- Plain HTML, CSS and JavaScript, with no frameworks or build step

## Tech Stack

| Layer | Tools |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox, media queries) |
| Interactivity | Vanilla JavaScript |
| Fonts | Instrument Sans and IBM Plex Mono (Google Fonts) |
| Hosting | Render |

## Project Structure

```
portfolio/
├── index.html                      # Page structure and content
├── style.css                       # Styling, layout, animations, responsive design
├── script.js                       # Mobile menu, skills terminal and filters
├── Drishti_Image.jpg               # Portrait used in the hero section
├── Drishti_Chopra_24BCY10096.pdf   # Downloadable resume
└── README.md
```

## Run Locally

1. Open the portfolio folder in VS Code.
2. Open the integrated terminal.
3. Start a local server:

   ```bash
   python3 -m http.server 5500
   ```

4. Visit http://localhost:5500 in your browser.

Keep the terminal running while viewing the site. You can also open `index.html` directly in a browser, but a local server is recommended.

## Notes

- Keep all files in the same folder, as they reference each other by relative path.
- Do not rename `script.js` or `style.css`.
- To update the resume, replace the PDF and make sure the `href` values in `index.html` point to the new filename.
- To change the skills shown in the terminal, edit the `entries` array in `script.js`.

## Featured Projects

| Project | Description | Stack |
| --- | --- | --- |
| [Sarkar Saathi](https://github.com/Drishti-tech2507/sarkar-saathi) ([live](https://sarkar-saathi-6.onrender.com/)) | AI-powered platform for government scheme discovery, eligibility checks and multilingual assistance | Next.js, MongoDB, Gemini API, JWT |
| [PaperNest](https://github.com/Drishti-tech2507/PaperNest) | Reading and research platform combining books, papers and news with secure authentication | React, Express, MongoDB, Nodemailer |
| [Network Reconnaissance](https://github.com/Drishti-tech2507/network-reconnaissance-nmap) ([live](https://drishti-tech2507.github.io/network-reconnaissance-nmap/)) | Ethical network scanning in a lab to find live hosts, open ports and services | Nmap, Kali Linux |

## Contact

- Email: drishtic250706@gmail.com
- LinkedIn: [drishti-chopra](https://www.linkedin.com/in/drishti-chopra-658668313)
- GitHub: [Drishti-tech2507](https://github.com/Drishti-tech2507)

Open to internships and collaborations in software development and cybersecurity.

© 2026 Drishti Chopra
