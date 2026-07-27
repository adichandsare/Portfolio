import React from 'react';
import { Download, FileText, CheckCircle } from 'lucide-react';

const ResumeDownload = () => {
  const handleDownload = () => {
    // For now, opens the HTML version
    // After you generate the PDF, it will download the PDF
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Aditya_Chandsare_Resume.pdf';
    link.click();
  };

  const handlePreview = () => {
    window.open('/resume-generator.html', '_blank');
  };

  return (
    <div className="bg-[#0A2947]/70 backdrop-blur-xl rounded-2xl p-8 border border-[#D3D4C0]/20">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-[#8B5E3C] to-[#D3D4C0] rounded-xl flex items-center justify-center flex-shrink-0">
          <FileText className="w-6 h-6 text-[#0A2947]" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#F3E4C9] mb-2">
            Download Resume
          </h3>
          <p className="text-[#D3D4C0]/80 text-sm">
            ATS-friendly, professionally formatted PDF
          </p>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-2 text-sm text-[#D3D4C0]/70">
          <CheckCircle className="w-4 h-4 text-[#8B5E3C]" />
          <span>Optimized for Applicant Tracking Systems</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#D3D4C0]/70">
          <CheckCircle className="w-4 h-4 text-[#8B5E3C]" />
          <span>1-page professional format</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#D3D4C0]/70">
          <CheckCircle className="w-4 h-4 text-[#8B5E3C]" />
          <span>Updated with latest experience</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleDownload}
          className="flex-1 bg-gradient-to-r from-[#8B5E3C] to-[#8B5E3C]/80 hover:from-[#8B5E3C]/90 hover:to-[#8B5E3C]/70 text-[#F3E4C9] px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          <Download className="w-5 h-5 group-hover:animate-bounce" />
          Download PDF
        </button>
        <button
          onClick={handlePreview}
          className="px-6 py-3 rounded-xl border-2 border-[#8B5E3C] text-[#8B5E3C] hover:bg-[#8B5E3C]/10 transition-all duration-300 font-semibold"
        >
          Preview
        </button>
      </div>
    </div>
  );
};

export default ResumeDownload;