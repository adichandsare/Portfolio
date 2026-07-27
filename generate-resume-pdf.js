const fs = require('fs');
const path = require('path');

// Simple HTML to PDF converter for Node.js
const generatePDF = async () => {
  try {
    // Check if puppeteer is available
    let puppeteer;
    try {
      puppeteer = require('puppeteer');
    } catch (e) {
      console.log('Installing puppeteer for PDF generation...');
      const { execSync } = require('child_process');
      execSync('npm install --no-save puppeteer', { stdio: 'inherit' });
      puppeteer = require('puppeteer');
    }

    console.log('Launching browser...');
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    
    const htmlPath = path.join(__dirname, 'resume-generator.html');
    const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
    
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    
    const pdfPath = path.join(__dirname, 'public', 'resume.pdf');
    
    await page.pdf({
      path: pdfPath,
      format: 'Letter',
      printBackground: true,
      margin: {
        top: '0.4in',
        right: '0.5in',
        bottom: '0.4in',
        left: '0.5in'
      }
    });

    await browser.close();
    
    console.log('✅ Resume PDF generated successfully!');
    console.log(`📄 Location: ${pdfPath}`);
    console.log('\n🎯 Your ATS-friendly resume is ready!');
    
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
};

generatePDF();