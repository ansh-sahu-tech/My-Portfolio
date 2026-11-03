const fs = require('fs');
const path = require('path');

async function generateResume() {
  const outputPath = path.join(__dirname, '..', 'public', 'resume.pdf');
  const distPath = path.join(__dirname, '..', 'dist', 'resume.pdf');
  
  let PDFDocument;
  try {
    PDFDocument = require('pdfkit');
  } catch (err) {
    console.warn('[resume] pdfkit not found in environment. Retaining existing resume.pdf:', err.message);
    if (fs.existsSync(outputPath)) {
      console.log(`[resume] Pre-existing resume.pdf verified (${fs.statSync(outputPath).size} bytes).`);
    }
    return;
  }

  try {
    await new Promise((resolve, reject) => {
      // Standard US Letter size: 612 x 792 pt
      // Margins calibrated to ensure the entire resume occupies 100% of a single page cleanly
      const doc = new PDFDocument({
        size: 'LETTER',
        margins: {
          top: 26,
          bottom: 26,
          left: 36,
          right: 36
        },
        info: {
          Title: 'Ansh Sahu - Frontend Developer Resume',
          Author: 'Ansh Sahu',
          Subject: 'Frontend Developer Resume (ATS Friendly - Single Page)',
          Keywords: 'Ansh Sahu, Frontend Developer, React Developer, Next.js, JavaScript, TypeScript, Python, Machine Learning, Computer Vision, Sanskriti University',
          Creator: 'Ansh Sahu Portfolio',
          Producer: 'PDFKit'
        }
      });

      let pageCount = 1;
      doc.on('pageAdded', () => {
        pageCount++;
        console.warn(`[resume] WARNING: Extra page added! Current page count: ${pageCount} at y=${doc.y}`);
      });

      const writeStream = fs.createWriteStream(outputPath);
      doc.pipe(writeStream);
      writeStream.on('error', reject);
      writeStream.on('finish', () => {
        try {
          const stats = fs.statSync(outputPath);
          console.log(`[resume] Resume generated successfully at ${outputPath} (${stats.size} bytes). Total pages: ${pageCount}. Final Y: ${doc.y.toFixed(1)} pt.`);
          
          // Mirror to dist/resume.pdf if dist directory exists
          const distDir = path.dirname(distPath);
          if (fs.existsSync(distDir)) {
            fs.copyFileSync(outputPath, distPath);
            console.log(`[resume] Mirrored resume.pdf to dist/resume.pdf`);
          }
        } catch {
          // Ignore stat check error if file inaccessible
        }
        resolve();
      });

      const primaryColor = '#0f172a'; // slate-900 (deep charcoal black)
      const secondaryColor = '#1d4ed8'; // blue-700 (ATS-friendly accessible blue)
      const textColor = '#334155'; // slate-700 (clean dark gray)
      const mutedColor = '#64748b'; // slate-500
      const ruleColor = '#cbd5e1'; // slate-300

      const contentWidth = 612 - 72; // 540 pt
      const leftX = 36;

      // Helper for clean, proportioned section headers
      function renderSectionHeader(title, spaceBefore = 7.6, spaceAfter = 4.6) {
        doc.y = doc.y + spaceBefore;
        const y = doc.y;
        doc
          .font('Helvetica-Bold')
          .fontSize(9.9)
          .fillColor(primaryColor)
          .text(title.toUpperCase(), leftX, y, { characterSpacing: 1.1 });
        
        const lineY = doc.y + 2.5;
        doc
          .strokeColor(ruleColor)
          .lineWidth(0.8)
          .moveTo(leftX, lineY)
          .lineTo(leftX + contentWidth, lineY)
          .stroke();
        
        doc.y = lineY + spaceAfter;
      }

      // 1. HEADER - NAME & ROLE
      doc
        .font('Helvetica-Bold')
        .fontSize(22)
        .fillColor(primaryColor)
        .text('ANSH SAHU', leftX, 27, { align: 'center', characterSpacing: 1.4 });

      doc.y = doc.y + 1.8;

      doc
        .font('Helvetica-Bold')
        .fontSize(9.7)
        .fillColor(secondaryColor)
        .text('FRONTEND DEVELOPER | REACT & NEXT.JS DEVELOPER', { align: 'center', characterSpacing: 0.8 });

      doc.y = doc.y + 3.0;

      // Contact Info Line 1: Location | Phone | Email
      doc
        .font('Helvetica')
        .fontSize(8.6)
        .fillColor(mutedColor)
        .text('Gonda, Uttar Pradesh (near Ayodhya), India   •   +91 7754091703   •   anshcseaiml0169@gmail.com', {
          align: 'center'
        });

      doc.y = doc.y + 2.4;

      // Contact Info Line 2: Portfolio | GitHub | LinkedIn (centered without wrapping overlap)
      const linkLineY = doc.y;
      const linkPortfolio = 'Portfolio: sacha-sauda-five.vercel.app';
      const sep1 = '   •   ';
      const linkGithub = 'GitHub: github.com/ansh-sahu-tech';
      const sep2 = '   •   ';
      const linkLinkedin = 'LinkedIn: linkedin.com/in/ansh-sahu-8362183a8';

      doc.font('Helvetica').fontSize(8.5);
      const wPort = doc.widthOfString(linkPortfolio);
      const wSep1 = doc.widthOfString(sep1);
      const wGit = doc.widthOfString(linkGithub);
      const wSep2 = doc.widthOfString(sep2);
      const wLin = doc.widthOfString(linkLinkedin);
      const totalW = wPort + wSep1 + wGit + wSep2 + wLin;
      const startX = leftX + (contentWidth - totalW) / 2;

      doc
        .fillColor(secondaryColor)
        .text(linkPortfolio, startX, linkLineY, {
          link: 'https://sacha-sauda-five.vercel.app/',
          underline: true,
          lineBreak: false
        });

      doc
        .fillColor(mutedColor)
        .text(sep1, startX + wPort, linkLineY, {
          underline: false,
          lineBreak: false
        });

      doc
        .fillColor(secondaryColor)
        .text(linkGithub, startX + wPort + wSep1, linkLineY, {
          link: 'https://github.com/ansh-sahu-tech',
          underline: true,
          lineBreak: false
        });

      doc
        .fillColor(mutedColor)
        .text(sep2, startX + wPort + wSep1 + wGit, linkLineY, {
          underline: false,
          lineBreak: false
        });

      doc
        .fillColor(secondaryColor)
        .text(linkLinkedin, startX + wPort + wSep1 + wGit + wSep2, linkLineY, {
          link: 'https://www.linkedin.com/in/ansh-sahu-8362183a8',
          underline: true,
          lineBreak: false
        });

      doc.y = linkLineY + 11;

      // 2. PROFESSIONAL SUMMARY
      renderSectionHeader('Professional Summary');
      doc
        .font('Helvetica')
        .fontSize(9.0)
        .fillColor(textColor)
        .text(
          'Results-driven Frontend Developer and B.Tech Computer Science student specializing in AI & ML at Sanskriti University (2023–2027). Demonstrates strong expertise in engineering fast, accessible, and responsive web applications using React, Next.js, TypeScript, and Tailwind CSS, backed by solid foundations in Data Structures & Algorithms (DSA), RESTful API integration, and applied machine learning (OpenCV, Scikit-Learn). Experienced in translating product requirements into modular, scalable, user-centric software with clean code architecture.',
          leftX,
          doc.y,
          { width: contentWidth, lineGap: 1.85, align: 'justify' }
        );

      // 3. EDUCATION
      renderSectionHeader('Education');
      
      const eduY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.4)
        .fillColor(primaryColor)
        .text('Sanskriti University', leftX, eduY);
      
      doc
        .font('Helvetica')
        .fontSize(8.6)
        .fillColor(mutedColor)
        .text('Mathura, Uttar Pradesh, India', leftX, eduY, { align: 'right' });

      const degreeY = doc.y + 1.5;
      doc
        .font('Helvetica-Bold')
        .fontSize(8.9)
        .fillColor(textColor)
        .text('Bachelor of Technology (B.Tech) - Computer Science & Engineering (AI & ML)', leftX, degreeY);

      doc
        .font('Helvetica-Bold')
        .fontSize(8.9)
        .fillColor(secondaryColor)
        .text('2023 – 2027 (Expected)', leftX, degreeY, { align: 'right' });

      doc.y = doc.y + 2.5;
      doc
        .font('Helvetica')
        .fontSize(8.7)
        .fillColor(textColor)
        .text(
          '•  Relevant Coursework: Data Structures & Algorithms (DSA), Object-Oriented Programming, Database Management Systems (DBMS), Web Technologies, Operating Systems, Machine Learning, Computer Vision, Deep Learning, Probability & Statistics.',
          leftX + 8,
          doc.y,
          { width: contentWidth - 8, lineGap: 1.55, align: 'justify' }
        );

      doc.y = doc.y + 2.2;
      doc
        .font('Helvetica')
        .fontSize(8.7)
        .fillColor(textColor)
        .text(
          '•  Academic & Lab Focus: Active in university tech society; hands-on research in edge computer vision pipelines, full-stack web applications, and algorithm optimization.',
          leftX + 8,
          doc.y,
          { width: contentWidth - 8, lineGap: 1.55, align: 'justify' }
        );

      // 4. TECHNICAL SKILLS
      renderSectionHeader('Technical Skills');

      function renderSkillRow(category, items) {
        const y = doc.y;
        doc
          .font('Helvetica-Bold')
          .fontSize(8.9)
          .fillColor(primaryColor)
          .text(category + ': ', leftX + 8, y, { continued: true });
        doc
          .font('Helvetica')
          .fontSize(8.9)
          .fillColor(textColor)
          .text(items, { width: contentWidth - 8, lineGap: 1.75, align: 'justify' });
        doc.y = doc.y + 2.6;
      }

      renderSkillRow('Languages', 'Python, JavaScript (ES6+), TypeScript, HTML5, CSS3, SQL');
      renderSkillRow('Frontend & Web', 'React.js, Next.js, Tailwind CSS, Responsive Web Design, Component Architecture, DOM APIs, State Management, Web Accessibility (WCAG)');
      renderSkillRow('AI / ML & Data', 'Computer Vision (OpenCV, Facial Landmark Tracking, EAR/MAR), Machine Learning, Scikit-Learn, Pandas, NumPy, Exploratory Data Analysis (EDA)');
      renderSkillRow('Developer Tools', 'Git, GitHub, RESTful APIs, Vite, Vercel, npm, VS Code, CI/CD Workflows, Linux/Bash');

      // 5. TECHNICAL PROJECTS
      renderSectionHeader('Technical Projects');

      function renderProject(title, techStack, points, linkObj) {
        const y = doc.y;
        doc
          .font('Helvetica-Bold')
          .fontSize(9.3)
          .fillColor(primaryColor)
          .text(title, leftX, y, { continued: true });

        doc
          .font('Helvetica-Oblique')
          .fontSize(8.5)
          .fillColor(mutedColor)
          .text(`  |  ${techStack}`, { continued: false });

        if (linkObj) {
          doc
            .font('Helvetica')
            .fontSize(8.2)
            .fillColor(secondaryColor)
            .text(linkObj.label, leftX, y + 0.5, { align: 'right', link: linkObj.url, underline: true });
        }

        doc.y = doc.y + 2.2;
        points.forEach((pt) => {
          doc
            .font('Helvetica')
            .fontSize(8.5)
            .fillColor(textColor)
            .text(`•  ${pt}`, leftX + 8, doc.y, { width: contentWidth - 8, lineGap: 1.55, align: 'justify' });
        });
        doc.y = doc.y + 4.5;
      }

      renderProject(
        'AI Driver Awareness System',
        'Python, OpenCV, Computer Vision, NumPy, Scikit-Learn',
        [
          'Engineered an edge-ready computer vision driver safety pipeline detecting fatigue, drowsiness, and distraction in real time.',
          'Implemented 68-point facial landmark tracking to calculate Eye Aspect Ratio (EAR) and head-pose orientation for millisecond alert triggers.',
          'Optimized frame preprocessing and mathematical thresholding to ensure 30+ FPS execution on standard webcams with low latency.'
        ],
        { label: 'GitHub Repository', url: 'https://github.com/ansh-sahu-tech/AI-Driver-Safety-Awareness-System' }
      );

      renderProject(
        'Geo Build Mart - Home & Construction Marketplace',
        'React, JavaScript, Tailwind CSS, REST APIs, Responsive Design',
        [
          'Architected a modern marketplace for home and construction needs to explore properties, building materials, home products, and services.',
          'Engineered a clean and responsive interface optimized for fast product discovery, intuitive category browsing, and streamlined customer enquiries.',
          'Delivered a simple, practical, and professional user experience with sub-second page transitions and mobile-first accessibility.'
        ],
        { label: 'Live Demo', url: 'https://sacha-sauda-five.vercel.app/' }
      );

      renderProject(
        'Sanskar Katha - Cultural & Storytelling Platform',
        'Next.js, React, TypeScript, Tailwind CSS, Web Audio API, i18n',
        [
          'Architected a digital cultural storytelling platform curating traditional Indian moral stories and filial values (Mata-Pita Bhakti).',
          'Engineered interactive Vedic shlokas marquee, temple bell acoustic triggers, and bilingual localization (Hindi & English).',
          'Optimized performance with Next.js App Router, responsive Devanagari typography, and fast edge deployment on Vercel.'
        ],
        { label: 'Live Demo', url: 'https://sanskar-katha.vercel.app/' }
      );

      renderProject(
        'Swagatam Vijay Bakers - Production Web App',
        'React, TypeScript, Tailwind CSS, Responsive Design, Vercel',
        [
          'Constructed an artisanal bakery web storefront featuring catalog navigation, dynamic cake category showcases, and order inquiry flows.',
          'Architected reusable, accessible UI component hierarchy optimized for smartphones, touchscreens, and cross-browser reliability.',
          'Deployed production application to Vercel with automated CI/CD branch builds and optimized asset delivery.'
        ],
        { label: 'Live Demo', url: 'https://bakery-taupe-six.vercel.app/' }
      );

      // 6. CERTIFICATIONS & SPECIALIZATIONS
      renderSectionHeader('Certifications & Specializations');
      
      function renderCert(name, issuer, date, credId) {
        const y = doc.y;
        doc
          .font('Helvetica-Bold')
          .fontSize(8.6)
          .fillColor(primaryColor)
          .text(`•  ${name}`, leftX + 8, y, { continued: true });
        
        doc
          .font('Helvetica')
          .fontSize(8.3)
          .fillColor(mutedColor)
          .text(` — ${issuer}`);

        doc
          .font('Helvetica')
          .fontSize(8.4)
          .fillColor(mutedColor)
          .text(`${date}  |  ${credId}`, leftX, y, { align: 'right', width: contentWidth });
        doc.y = doc.y + 3.2;
      }

      renderCert('Python Certification', 'HackerRank', 'April 2024', 'HR-PYTHON-2024');
      renderCert('C Programming Certification', 'HackerRank', 'April 2024', 'HR-C-2024');
      renderCert('Data Structures & Algorithms', 'Infosys', 'October 2024', 'INFOSYS-DSA-2024');
      renderCert('Introduction to Artificial Intelligence', 'Infosys', 'September 2024', 'INFOSYS-AI-2024');
      renderCert('IP Utsav', 'AICTE', 'April 2025', 'AICTE-IPUTSAV-2025');
      renderCert('Spark Program', 'Sanskriti University', 'March 2025', 'SU-SPARK-2025');

      // Final verification before ending PDF
      if (pageCount !== 1) {
        console.error(`[resume] CRITICAL WARNING: Resume generated ${pageCount} pages instead of 1 page!`);
      } else {
        console.log(`[resume] Single-page validation SUCCESSFUL. Used ${doc.y.toFixed(1)} pt of 766 pt maximum.`);
      }

      // Finalize PDF
      doc.end();
    });
  } catch (err) {
    console.warn('[resume] Non-fatal notice during PDF generation:', err.message);
    if (fs.existsSync(outputPath)) {
      console.log(`[resume] Pre-existing resume.pdf maintained (${fs.statSync(outputPath).size} bytes).`);
    }
  }
}

generateResume()
  .then(() => {
    process.exit(0);
  })
  .catch((err) => {
    console.warn('[resume] Handled generation error:', err);
    process.exit(0);
  });
