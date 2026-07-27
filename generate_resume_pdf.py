import os
import subprocess
import sys

def generate_pdf():
    """Generate PDF from HTML using weasyprint or chromium"""
    
    html_file = "resume-generator.html"
    pdf_file = "public/resume.pdf"
    
    # Ensure public directory exists
    os.makedirs("public", exist_ok=True)
    
    # Try weasyprint first (better for simple HTML)
    try:
        import weasyprint
        print("📄 Generating PDF with WeasyPrint...")
        weasyprint.HTML(filename=html_file).write_pdf(pdf_file)
        print(f"✅ Resume PDF generated successfully!")
        print(f"📍 Location: {os.path.abspath(pdf_file)}")
        return
    except ImportError:
        print("WeasyPrint not found, installing...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "weasyprint"])
        import weasyprint
        weasyprint.HTML(filename=html_file).write_pdf(pdf_file)
        print(f"✅ Resume PDF generated successfully!")
        print(f"📍 Location: {os.path.abspath(pdf_file)}")
        return
    except Exception as e:
        print(f"WeasyPrint error: {e}")
        print("Trying alternative method...")
    
    # Alternative: try pyppeteer
    try:
        import asyncio
        from pyppeteer import launch
        
        async def generate():
            browser = await launch()
            page = await browser.newPage()
            await page.goto(f'file://{os.path.abspath(html_file)}')
            await page.pdf({'path': pdf_file, 'format': 'Letter'})
            await browser.close()
        
        asyncio.get_event_loop().run_until_complete(generate())
        print(f"✅ Resume PDF generated successfully!")
        print(f"📍 Location: {os.path.abspath(pdf_file)}")
    except Exception as e:
        print(f"❌ Error: {e}")
        print("\n💡 Alternative: Open resume-generator.html in Chrome and Print to PDF")
        print("   1. Open Chrome browser")
        print("   2. Open resume-generator.html")
        print("   3. Press Ctrl+P")
        print("   4. Save as PDF to public/resume.pdf")

if __name__ == "__main__":
    generate_pdf()
