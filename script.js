// ========================================
// SCROLL TO SECTION FUNCTION
// ========================================
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ 
    behavior: 'smooth' 
  });
}

// ========================================
// COMPANY & POSITION SELECTION HANDLER
// ========================================
const companySelect = document.getElementById('companySelect');
const positionSelect = document.getElementById('positionSelect');
const customInputs = document.getElementById('customInputs');
const customCompany = document.getElementById('customCompany');
const customPosition = document.getElementById('customPosition');
const selectedInfo = document.getElementById('selectedInfo');
const displayCompany = document.getElementById('displayCompany');
const displayPosition = document.getElementById('displayPosition');

let selectedCompanyValue = '';
let selectedPositionValue = '';

// Handle company selection
if (companySelect) {
  companySelect.addEventListener('change', function() {
    if (this.value === 'other') {
      customInputs.style.display = 'grid';
      customCompany.required = true;
    } else {
      // Only hide if position is not "other"
      if (positionSelect.value !== 'other') {
        customInputs.style.display = 'none';
      }
      customCompany.required = false;
      customCompany.value = '';
    }
    updateSelectionDisplay();
  });
}

// Handle position selection
if (positionSelect) {
  positionSelect.addEventListener('change', function() {
    if (this.value === 'other') {
      if (customInputs.style.display === 'none') {
        customInputs.style.display = 'grid';
      }
      customPosition.required = true;
    } else {
      // Only hide if company is not "other"
      if (companySelect.value !== 'other') {
        customInputs.style.display = 'none';
      }
      customPosition.required = false;
      customPosition.value = '';
    }
    updateSelectionDisplay();
  });
}

// Handle custom inputs
if (customCompany) {
  customCompany.addEventListener('input', updateSelectionDisplay);
}
if (customPosition) {
  customPosition.addEventListener('input', updateSelectionDisplay);
}

// Update the selection display
function updateSelectionDisplay() {
  const company = companySelect.value === 'other' ? 
                  customCompany.value : 
                  companySelect.options[companySelect.selectedIndex].text;
  
  const position = positionSelect.value === 'other' ? 
                   customPosition.value : 
                   positionSelect.options[positionSelect.selectedIndex].text;

  if (company && company !== 'Choose a company...' && 
      position && position !== 'Choose a position...') {
    selectedCompanyValue = company;
    selectedPositionValue = position;
    displayCompany.textContent = company;
    displayPosition.textContent = position;
    selectedInfo.style.display = 'block';
  } else {
    selectedInfo.style.display = 'none';
  }
}

// ========================================
// FILE UPLOAD HANDLER
// ========================================
const resumeFile = document.getElementById('resumeFile');
const uploadBox = document.getElementById('uploadBox');
const fileName = document.getElementById('fileName');
const resumeText = document.getElementById('resumeText');

let uploadedFileContent = '';

// Click to upload
if (uploadBox) {
  uploadBox.addEventListener('click', () => {
    resumeFile.click();
  });
}

// File selection handler
if (resumeFile) {
  resumeFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFile(file);
    }
  });
}

// Drag and drop handlers
if (uploadBox) {
  uploadBox.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadBox.classList.add('drag-over');
  });

  uploadBox.addEventListener('dragleave', () => {
    uploadBox.classList.remove('drag-over');
  });

  uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.classList.remove('drag-over');
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  });
}

// Handle file processing
function handleFile(file) {
  // Check file size (10MB limit)
  if (file.size > 10 * 1024 * 1024) {
    alert('File size exceeds 10MB limit');
    return;
  }

  // Check file type
  const allowedTypes = ['application/pdf', 'application/msword', 
                        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                        'text/plain'];
  
  if (!allowedTypes.includes(file.type)) {
    alert('Please upload a PDF, DOC, DOCX, or TXT file');
    return;
  }

  // Show file name
  fileName.textContent = `📄 ${file.name}`;
  fileName.classList.add('show');

  // Read file content
  const reader = new FileReader();
  
  if (file.type === 'text/plain') {
    reader.onload = (e) => {
      uploadedFileContent = e.target.result;
      resumeText.value = ''; // Clear manual text input
    };
    reader.readAsText(file);
  } else if (file.type === 'application/pdf') {
    // For PDF files - simulate content extraction
    uploadedFileContent = `PDF file uploaded: ${file.name}`;
    alert('PDF file uploaded successfully! Analysis will process the document.');
  } else {
    // For DOC/DOCX files - simulate content extraction
    uploadedFileContent = `DOC file uploaded: ${file.name}`;
    alert('DOC/DOCX file uploaded successfully! Analysis will process the document.');
  }
}

// ========================================
// RESUME ANALYSIS HANDLER
// ========================================
const analyzeBtn = document.getElementById('analyze');
if (analyzeBtn) {
  analyzeBtn.addEventListener('click', function() {
    // Check if company and position are selected
    if (!companySelect.value || companySelect.value === '') {
      alert('⚠️ Please select a target company first!');
      companySelect.focus();
      companySelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (!positionSelect.value || positionSelect.value === '') {
      alert('⚠️ Please select a desired position first!');
      positionSelect.focus();
      positionSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Check custom inputs if "other" is selected
    if (companySelect.value === 'other' && !customCompany.value.trim()) {
      alert('⚠️ Please enter the company name!');
      customCompany.focus();
      return;
    }

    if (positionSelect.value === 'other' && !customPosition.value.trim()) {
      alert('⚠️ Please enter the position title!');
      customPosition.focus();
      return;
    }

    // Check for resume content
    const content = uploadedFileContent || resumeText.value;
    if (!content.trim()) {
      alert('⚠️ Please upload a resume file or paste your resume text!');
      uploadBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Store selection data for later use
    const selectionData = {
      company: selectedCompanyValue,
      position: selectedPositionValue,
      companyValue: companySelect.value,
      positionValue: positionSelect.value
    };

    // Save to localStorage for interview and scorecard sections
    localStorage.setItem('jobSelection', JSON.stringify(selectionData));

    // Proceed with analysis
    analyzeResume(content, selectionData);
  });
}

// Analyze Resume Function
function analyzeResume(content, selectionData) {
  const resultBox = document.getElementById('resultBox');
  
  // Scroll to result box
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  
  // Show loading state
  resultBox.innerHTML = `
    <div style="text-align: center; padding: 40px;">
      <div style="border: 4px solid rgba(59, 130, 246, 0.3); border-top: 4px solid #3b82f6; border-radius: 50%; width: 50px; height: 50px; animation: spin 1s linear infinite; margin: 0 auto 20px;"></div>
      <p style="color: #e2e8f0; font-size: 1.1rem;">Analyzing your resume for <strong style="color: #38bdf8;">${selectionData.company}</strong> - <strong style="color: #38bdf8;">${selectionData.position}</strong>...</p>
      <p style="color: #94a3b8; font-size: 0.95rem; margin-top: 10px;">Comparing with company-specific criteria...</p>
    </div>
  `;

  // Simulate analysis (3 seconds)
  setTimeout(() => {
    // Calculate resume score based on content length and keywords
    const score = calculateResumeScore(content, selectionData);
    
    resultBox.innerHTML = `
      <div style="padding: 30px;">
        <h3 style="color: #38bdf8; margin-bottom: 20px; font-size: 1.8rem;">✨ Analysis Complete for ${selectionData.company}</h3>
        
        <div style="background: rgba(15, 23, 42, 0.6); padding: 20px; border-radius: 12px; border: 1px solid rgba(59, 130, 246, 0.3); margin-bottom: 20px;">
          <h4 style="color: #3b82f6; margin-bottom: 12px;">📊 Resume Match Score</h4>
          <div style="background: rgba(59, 130, 246, 0.2); height: 30px; border-radius: 15px; overflow: hidden;">
            <div style="background: linear-gradient(90deg, #3b82f6, #10b981); height: 100%; width: ${score}%; display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; transition: width 2s ease;">${score}%</div>
          </div>
        </div>
        
        <div style="background: rgba(15, 23, 42, 0.6); padding: 20px; border-radius: 12px; border: 1px solid rgba(59, 130, 246, 0.3); margin-bottom: 20px;">
          <h4 style="color: #3b82f6; margin-bottom: 15px;">🎯 Key Insights</h4>
          <ul style="text-align: left; color: #cbd5e1; line-height: 2;">
            <li>✅ Resume format is ATS-compatible</li>
            <li>✅ ${getSkillsCount(content)} relevant skills identified</li>
            <li>✅ ${getExperienceLevel(content)} experience detected</li>
            <li>${score >= 75 ? '✅' : '⚠️'} Match score: ${getScoreRating(score)}</li>
          </ul>
        </div>
        
        <p style="color: #e2e8f0; line-height: 1.8; margin-bottom: 15px;">Your resume shows <strong style="color: #38bdf8;">${getScoreRating(score).toLowerCase()}</strong> alignment with <strong style="color: #38bdf8;">${selectionData.company}'s</strong> requirements for the <strong style="color: #38bdf8;">${selectionData.position}</strong> role.</p>
        
        <p style="color: #94a3b8; line-height: 1.8;">📝 Based on ${selectionData.company}'s hiring criteria, we've prepared customized interview questions. Proceed to the mock interview section below to practice!</p>
        
        <div style="margin-top: 25px; padding: 20px; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(59, 130, 246, 0.1)); border: 2px solid rgba(16, 185, 129, 0.4); border-radius: 12px;">
          <p style="color: #10b981; font-weight: 600; margin: 0;">✨ Ready for the next step? Scroll down to start your AI Mock Interview!</p>
        </div>
      </div>
    `;

    // Show interview section as ready
    document.getElementById('interviewStatus').style.display = 'none';
    document.getElementById('interviewReady').style.display = 'block';
    
    // Update interview section with company info
    document.getElementById('detectedPosition').textContent = selectionData.position;
    document.getElementById('analysisSummary').textContent = 
      `We've analyzed your resume against ${selectionData.company}'s hiring standards and prepared ${selectionData.company}-specific interview questions for the ${selectionData.position} role.`;
    
    // Store resume analysis data
    const analysisData = {
      score: score,
      company: selectionData.company,
      position: selectionData.position,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem('resumeAnalysis', JSON.stringify(analysisData));
    
    // Scroll to interview section
    setTimeout(() => {
      document.getElementById('interview').scrollIntoView({ behavior: 'smooth' });
    }, 1000);
    
  }, 3000);
}

// Helper function to calculate resume score
function calculateResumeScore(content, selectionData) {
  let score = 60; // Base score
  
  const contentLower = content.toLowerCase();
  
  // Check for keywords
  const keywords = ['experience', 'skills', 'project', 'achievement', 'responsibility', 
                   'developed', 'managed', 'led', 'implemented', 'improved'];
  keywords.forEach(keyword => {
    if (contentLower.includes(keyword)) score += 2;
  });
  
  // Check for metrics/numbers
  if (/\d+%|\d+ years?|\$\d+/.test(content)) score += 5;
  
  // Check length (adequate detail)
  if (content.length > 500) score += 5;
  if (content.length > 1000) score += 5;
  
  // Cap at 95
  return Math.min(score, 95);
}

// Helper function to get skills count
function getSkillsCount(content) {
  const skillKeywords = ['javascript', 'python', 'java', 'react', 'node', 'sql', 'aws', 
                        'git', 'docker', 'kubernetes', 'html', 'css', 'typescript'];
  let count = 0;
  const contentLower = content.toLowerCase();
  skillKeywords.forEach(skill => {
    if (contentLower.includes(skill)) count++;
  });
  return count > 0 ? count : 'Several';
}

// Helper function to get experience level
function getExperienceLevel(content) {
  const contentLower = content.toLowerCase();
  if (contentLower.includes('senior') || /\d+\+?\s*years?/.test(content)) return 'Senior-level';
  if (contentLower.includes('junior') || contentLower.includes('entry')) return 'Entry-level';
  return 'Mid-level';
}

// Helper function to get score rating
function getScoreRating(score) {
  if (score >= 85) return 'Excellent';
  if (score >= 75) return 'Strong';
  if (score >= 65) return 'Good';
  return 'Moderate';
}

// ========================================
// START INTERVIEW BUTTON HANDLER
// ========================================
const startInterviewBtn = document.getElementById('startInterview');
if (startInterviewBtn) {
  startInterviewBtn.addEventListener('click', function() {
    // Get stored data
    const jobSelection = JSON.parse(localStorage.getItem('jobSelection') || '{}');
    const resumeAnalysis = JSON.parse(localStorage.getItem('resumeAnalysis') || '{}');
    
    // Store combined data for interview page
    const interviewData = {
      ...jobSelection,
      ...resumeAnalysis
    };
    localStorage.setItem('interviewData', JSON.stringify(interviewData));
    
    // Open interview page
    window.location.href = 'interview.html';
  });
}

// ========================================
// ADD SPIN ANIMATION FOR LOADING
// ========================================
const style = document.createElement('style');
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

// ========================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ========================================
// SCORECARD DEMO (Show on page load for demo)
// ========================================
// Uncomment the lines below to test the scorecard display
// setTimeout(() => {
//   document.getElementById('scorecardStatus').style.display = 'none';
//   document.getElementById('scorecardReady').style.display = 'block';
// }, 1000);

console.log('PrepAIre - Website loaded successfully! 🚀');

function speakText(text) {
  // Stop any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US"; // Choose accent (en-GB, en-IN, etc.)
  utterance.rate = 1;       // Speed: 0.8 - 1.2 is best
  utterance.pitch = 1;      // Pitch: 0.8 - 1.2 for natural tone
  utterance.volume = 1;     // Volume: 0 - 1

  // Try to pick an AI-like voice (Google or Zira often sound clean)
  const voices = window.speechSynthesis.getVoices();
  const aiVoice = voices.find(v => 
    v.name.toLowerCase().includes("zira") || 
    v.name.toLowerCase().includes("google")
  );
  if (aiVoice) utterance.voice = aiVoice;

  // Optional: Animate avatar while speaking
  const avatar = document.querySelector(".avatar-circle");
  if (avatar) avatar.classList.add("speaking");

  utterance.onend = () => {
    if (avatar) avatar.classList.remove("speaking");
  };

  window.speechSynthesis.speak(utterance);
}

