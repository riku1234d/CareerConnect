import React, { useState, useEffect } from "react";
import { FaUser, FaBuilding, FaCheckCircle, FaBriefcase, FaCamera, FaGlobe, FaLinkedin, FaCheck, FaTimes, FaPlus, FaUpload, FaEye, FaLock, FaUnlock, FaEnvelope, FaIdCard } from "react-icons/fa";

const RecruiterSetup = () => {
  /* ===================== STATES ===================== */
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([
    { id: "basic", title: "Basic Information", completed: false, saved: false, required: true },
    { id: "company", title: "Company Information", completed: false, saved: false, required: true },
    { id: "verification", title: "Company Verification", completed: false, saved: false, required: true },
    { id: "account", title: "Recruiter Account Type", completed: false, saved: false, required: true },
    { id: "companyProfile", title: "Company Profile Details", completed: false, saved: false, required: false },
    { id: "recruiterProfile", title: "Recruiter Profile Details", completed: false, saved: false, required: false },
    { id: "preferences", title: "Hiring Preferences", completed: false, saved: false, required: false }
  ]);
  
  const [completionPercentage, setCompletionPercentage] = useState(0);

  // Basic Information
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("");
  const [basicErrors, setBasicErrors] = useState({});

  // Company Information
  const [companyName, setCompanyName] = useState("");
  const [companyType, setCompanyType] = useState("");
  const [industry, setIndustry] = useState("");
  const [companyLocation, setCompanyLocation] = useState("");
  const [companyErrors, setCompanyErrors] = useState({});

  // Company Verification
  const [workEmail, setWorkEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [verificationMethod, setVerificationMethod] = useState("email");
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [verificationCode, setVerificationCode] = useState("");
  const [verificationErrors, setVerificationErrors] = useState({});

  // Recruiter Account Type
  const [hiringFor, setHiringFor] = useState("");
  const [accountErrors, setAccountErrors] = useState({});

  // Company Profile Details
  const [companyDescription, setCompanyDescription] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [foundedYear, setFoundedYear] = useState("");

  // Recruiter Profile Details
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [linkedinProfile, setLinkedinProfile] = useState("");

  // Hiring Preferences
  const [candidateExperience, setCandidateExperience] = useState("");
  const [hiringUrgency, setHiringUrgency] = useState("");
  const [workType, setWorkType] = useState("");

  // Dropdown options
  const roleOptions = [
    "HR",
    "Recruiter",
    "Founder",
    "Manager",
    "Team Lead",
    "Other"
  ];

  const companyTypeOptions = [
    "Startup",
    "MNC",
    "Agency",
    "Enterprise",
    "SME"
  ];

  const industryOptions = [
    "Technology",
    "Healthcare",
    "Finance",
    "Education",
    "Retail",
    "Manufacturing",
    "Consulting",
    "Other"
  ];

  const companySizeOptions = [
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-500 employees",
    "501-1000 employees",
    "1000+ employees"
  ];

  const experienceOptions = [
    "Fresher (0-1 years)",
    "Junior (1-3 years)",
    "Mid-level (3-5 years)",
    "Senior (5-10 years)",
    "Lead/Manager (10+ years)"
  ];

  const urgencyOptions = [
    "Immediate",
    "Within 1 month",
    "Within 3 months",
    "Flexible"
  ];

  /* ===================== VALIDATION ===================== */
  const validateBasicInfo = () => {
    const errors = {};
    if (!fullName) errors.fullName = "Full name is required";
    if (!email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Email is invalid";
    }
    if (!phoneNumber) errors.phoneNumber = "Phone number is required";
    if (!role) errors.role = "Role is required";
    setBasicErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateCompanyInfo = () => {
    const errors = {};
    if (!companyName) errors.companyName = "Company name is required";
    if (!companyType) errors.companyType = "Company type is required";
    if (!industry) errors.industry = "Industry is required";
    if (!companyLocation) errors.companyLocation = "Company location is required";
    setCompanyErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateVerification = () => {
    const errors = {};
    
    if (verificationMethod === "email") {
      if (!workEmail) {
        errors.workEmail = "Work email is required";
      } else if (!/\S+@\S+\.\S+/.test(workEmail)) {
        errors.workEmail = "Work email is invalid";
      } else if (!isEmailVerified) {
        errors.workEmail = "Please verify your email";
      }
    } else if (verificationMethod === "website") {
      if (!website) {
        errors.website = "Company website is required";
      } else if (!/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(website)) {
        errors.website = "Website URL is invalid";
      }
    } else if (verificationMethod === "linkedin") {
      if (!linkedinUrl) {
        errors.linkedinUrl = "LinkedIn URL is required";
      } else if (!/^(https?:\/\/)?(www\.)?linkedin\.com\/(company|in)\/[\w-]+\/?$/.test(linkedinUrl)) {
        errors.linkedinUrl = "LinkedIn URL is invalid";
      }
    }
    
    setVerificationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateAccountType = () => {
    const errors = {};
    if (!hiringFor) errors.hiringFor = "Please specify who you're hiring for";
    setAccountErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /* ===================== STEP HANDLERS ===================== */
  const handleSaveStep = () => {
    let isValid = false;
    
    switch (currentStep) {
      case 0: // Basic Information
        isValid = validateBasicInfo();
        break;
      case 1: // Company Information
        isValid = validateCompanyInfo();
        break;
      case 2: // Company Verification
        isValid = validateVerification();
        break;
      case 3: // Recruiter Account Type
        isValid = validateAccountType();
        break;
      default:
        isValid = true;
    }
    
    if (isValid) {
      const newSteps = [...steps];
      newSteps[currentStep].completed = true;
      newSteps[currentStep].saved = true;
      setSteps(newSteps);
      
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSkipStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Recruiter Profile Saved Successfully!");
  };

  /* ===================== COMPLETION CALCULATION ===================== */
  useEffect(() => {
    let filled = 0;
    const totalFields = 12; // Approximate total number of required fields

    if (fullName) filled++;
    if (email) filled++;
    if (phoneNumber) filled++;
    if (role) filled++;
    if (companyName) filled++;
    if (companyType) filled++;
    if (industry) filled++;
    if (companyLocation) filled++;
    if (workEmail || website || linkedinUrl) filled++;
    if (hiringFor) filled++;
    if (candidateExperience) filled++;
    if (hiringUrgency) filled++;

    setCompletionPercentage(Math.min(100, Math.round((filled / totalFields) * 100)));
  }, [
    fullName, email, phoneNumber, role,
    companyName, companyType, industry, companyLocation,
    workEmail, website, linkedinUrl, hiringFor,
    candidateExperience, hiringUrgency
  ]);

  /* ===================== HANDLERS ===================== */
  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const sendVerificationCode = () => {
    if (workEmail && /\S+@\S+\.\S+/.test(workEmail)) {
      alert(`Verification code sent to ${workEmail}`);
      // In a real app, this would trigger an API call to send the code
    }
  };

  const verifyEmailCode = () => {
    if (verificationCode === "123456") { // Mock verification
      setIsEmailVerified(true);
      setVerificationErrors({});
    } else {
      setVerificationErrors({ workEmail: "Invalid verification code" });
    }
  };

  /* ===================== UI ===================== */
  return (
    <>
      <div className="recruiter-root">
        <div className="recruiter-layout">

          {/* SIDEBAR */}
          <aside className="recruiter-sidebar">
            <div className="logo">
              
              <h2>CareerConnect</h2>
            </div>
            
            <div className="progress-box">
              <div className="progress-info">
                <span>Profile Completion</span>
                <span className="percentage">{completionPercentage}%</span>
              </div>
              <div className="progress-bar">
                <span style={{ width: `${completionPercentage}%` }}></span>
              </div>
              <p>Complete your profile to access all features</p>
            </div>

            <nav className="sidebar-nav">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  className={`${currentStep === index ? "active" : ""} ${step.completed ? "completed" : ""}`}
                  onClick={() => step.completed && setCurrentStep(index)}
                  disabled={!step.completed && currentStep !== index}
                >
                  <span className="icon">
                    {step.completed ? <FaCheck /> : 
                     currentStep === index ? <FaUnlock /> : <FaLock />}
                  </span>
                  <span>{step.title}</span>
                  {step.required && <span className="required-badge">Required</span>}
                </button>
              ))}
            </nav>
          </aside>

          {/* CONTENT */}
          <main className="recruiter-content">
            <form onSubmit={handleSubmit} className="card">
              <div className="card-header">
                <h2>{steps[currentStep].title}</h2>
                <div className="step-indicator">
                  Step {currentStep + 1} of {steps.length}
                </div>
              </div>

              <div className="card-body">
                {/* Step 1: Basic Information */}
                {currentStep === 0 && (
                  <div className="form-section">
                    <div className="profile-photo">
                      <div className="photo-preview">
                        {profilePhoto ? (
                          <img src={profilePhoto} alt="Profile" />
                        ) : (
                          <div className="photo-placeholder">
                            <FaUser />
                          </div>
                        )}
                      </div>
                      <div className="photo-upload">
                        <input 
                          type="file" 
                          id="profilePhoto"
                          accept="image/*"
                          onChange={handleProfilePhotoUpload}
                          style={{ display: "none" }}
                        />
                        <label htmlFor="profilePhoto" className="upload-btn">
                          <FaCamera />
                          <span>Upload Photo</span>
                        </label>
                        <p className="help-text">JPG, PNG or GIF. Max size of 5MB.</p>
                      </div>
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input 
                          placeholder="Enter your full name" 
                          value={fullName} 
                          onChange={e => setFullName(e.target.value)} 
                        />
                        {basicErrors.fullName && <span className="error">{basicErrors.fullName}</span>}
                      </div>
                      <div className="form-group">
                        <label>Official Email Address *</label>
                        <input 
                          placeholder="Enter your work email" 
                          value={email} 
                          onChange={e => setEmail(e.target.value)} 
                        />
                        {basicErrors.email && <span className="error">{basicErrors.email}</span>}
                      </div>
                      <div className="form-group">
                        <label>Mobile Number *</label>
                        <input 
                          placeholder="Enter your phone number" 
                          value={phoneNumber} 
                          onChange={e => setPhoneNumber(e.target.value)} 
                        />
                        {basicErrors.phoneNumber && <span className="error">{basicErrors.phoneNumber}</span>}
                      </div>
                      <div className="form-group">
                        <label>Role / Designation *</label>
                        <select value={role} onChange={e => setRole(e.target.value)}>
                          <option value="">Select your role</option>
                          {roleOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                        {basicErrors.role && <span className="error">{basicErrors.role}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Company Information */}
                {currentStep === 1 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Company Name *</label>
                        <input 
                          placeholder="Enter company name" 
                          value={companyName} 
                          onChange={e => setCompanyName(e.target.value)} 
                        />
                        {companyErrors.companyName && <span className="error">{companyErrors.companyName}</span>}
                      </div>
                      <div className="form-group">
                        <label>Company Type *</label>
                        <select value={companyType} onChange={e => setCompanyType(e.target.value)}>
                          <option value="">Select company type</option>
                          {companyTypeOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                        {companyErrors.companyType && <span className="error">{companyErrors.companyType}</span>}
                      </div>
                      <div className="form-group">
                        <label>Industry *</label>
                        <select value={industry} onChange={e => setIndustry(e.target.value)}>
                          <option value="">Select industry</option>
                          {industryOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                        {companyErrors.industry && <span className="error">{companyErrors.industry}</span>}
                      </div>
                      <div className="form-group">
                        <label>Company Location *</label>
                        <input 
                          placeholder="City, Country" 
                          value={companyLocation} 
                          onChange={e => setCompanyLocation(e.target.value)} 
                        />
                        {companyErrors.companyLocation && <span className="error">{companyErrors.companyLocation}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Company Verification */}
                {currentStep === 2 && (
                  <div className="form-section">
                    <div className="verification-methods">
                      <div className="method-selector">
                        <label className="radio-option">
                          <input 
                            type="radio" 
                            name="verificationMethod" 
                            checked={verificationMethod === "email"}
                            onChange={() => setVerificationMethod("email")}
                          />
                          <span>Work Email Verification</span>
                        </label>
                        <label className="radio-option">
                          <input 
                            type="radio" 
                            name="verificationMethod" 
                            checked={verificationMethod === "website"}
                            onChange={() => setVerificationMethod("website")}
                          />
                          <span>Company Website URL</span>
                        </label>
                        <label className="radio-option">
                          <input 
                            type="radio" 
                            name="verificationMethod" 
                            checked={verificationMethod === "linkedin"}
                            onChange={() => setVerificationMethod("linkedin")}
                          />
                          <span>LinkedIn Company Page URL</span>
                        </label>
                      </div>

                      <div className="verification-form">
                        {verificationMethod === "email" && (
                          <div className="email-verification">
                            <div className="form-group">
                              <label>Work Email Address *</label>
                              <div className="email-input-group">
                                <input 
                                  placeholder="Enter your work email" 
                                  value={workEmail} 
                                  onChange={e => setWorkEmail(e.target.value)}
                                  disabled={isEmailVerified}
                                />
                                {!isEmailVerified && (
                                  <button 
                                    type="button" 
                                    className="send-code-btn"
                                    onClick={sendVerificationCode}
                                    disabled={!workEmail || !/\S+@\S+\.\S+/.test(workEmail)}
                                  >
                                    Send Code
                                  </button>
                                )}
                              </div>
                              {verificationErrors.workEmail && <span className="error">{verificationErrors.workEmail}</span>}
                            </div>

                            {!isEmailVerified && (
                              <div className="form-group">
                                <label>Verification Code</label>
                                <div className="code-input-group">
                                  <input 
                                    placeholder="Enter 6-digit code" 
                                    value={verificationCode} 
                                    onChange={e => setVerificationCode(e.target.value)}
                                  />
                                  <button 
                                    type="button" 
                                    className="verify-btn"
                                    onClick={verifyEmailCode}
                                    disabled={!verificationCode}
                                  >
                                    Verify
                                  </button>
                                </div>
                              </div>
                            )}

                            {isEmailVerified && (
                              <div className="verification-success">
                                <FaCheckCircle />
                                <span>Email verified successfully!</span>
                              </div>
                            )}
                          </div>
                        )}

                        {verificationMethod === "website" && (
                          <div className="form-group">
                            <label>Company Website URL *</label>
                            <input 
                              placeholder="https://companywebsite.com" 
                              value={website} 
                              onChange={e => setWebsite(e.target.value)} 
                            />
                            {verificationErrors.website && <span className="error">{verificationErrors.website}</span>}
                          </div>
                        )}

                        {verificationMethod === "linkedin" && (
                          <div className="form-group">
                            <label>LinkedIn Company Page URL *</label>
                            <input 
                              placeholder="https://linkedin.com/company/companyname" 
                              value={linkedinUrl} 
                              onChange={e => setLinkedinUrl(e.target.value)} 
                            />
                            {verificationErrors.linkedinUrl && <span className="error">{verificationErrors.linkedinUrl}</span>}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="verification-notice">
                      <p><strong>Note:</strong> Your recruiter account will remain inactive until verification is completed.</p>
                    </div>
                  </div>
                )}

                {/* Step 4: Recruiter Account Type */}
                {currentStep === 3 && (
                  <div className="form-section">
                    <div className="account-type-selection">
                      <h4>Who are you hiring for?</h4>
                      <div className="account-options">
                        <div 
                          className={`account-option ${hiringFor === "own" ? "selected" : ""}`}
                          onClick={() => setHiringFor("own")}
                        >
                          <div className="option-icon">
                            <FaBuilding />
                          </div>
                          <div className="option-content">
                            <h5>Own Company</h5>
                            <p>Hiring directly for your own organization</p>
                          </div>
                        </div>
                        <div 
                          className={`account-option ${hiringFor === "client" ? "selected" : ""}`}
                          onClick={() => setHiringFor("client")}
                        >
                          <div className="option-icon">
                            <FaIdCard />
                          </div>
                          <div className="option-content">
                            <h5>Client Company</h5>
                            <p>Hiring on behalf of client companies (Agency)</p>
                          </div>
                        </div>
                      </div>
                      {accountErrors.hiringFor && <span className="error">{accountErrors.hiringFor}</span>}
                    </div>
                  </div>
                )}

                {/* Step 5: Company Profile Details */}
                {currentStep === 4 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group full-width">
                        <label>Company Description</label>
                        <textarea 
                          placeholder="Brief description of your company" 
                          value={companyDescription} 
                          onChange={e => setCompanyDescription(e.target.value)}
                          rows="4"
                        ></textarea>
                      </div>
                      <div className="form-group">
                        <label>Company Size</label>
                        <select value={companySize} onChange={e => setCompanySize(e.target.value)}>
                          <option value="">Select company size</option>
                          {companySizeOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Founded Year</label>
                        <input 
                          placeholder="e.g., 2010" 
                          value={foundedYear} 
                          onChange={e => setFoundedYear(e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 6: Recruiter Profile Details */}
                {currentStep === 5 && (
                  <div className="form-section">
                    <div className="profile-photo">
                      <div className="photo-preview">
                        {profilePhoto ? (
                          <img src={profilePhoto} alt="Profile" />
                        ) : (
                          <div className="photo-placeholder">
                            <FaUser />
                          </div>
                        )}
                      </div>
                      <div className="photo-upload">
                        <input 
                          type="file" 
                          id="profilePhoto"
                          accept="image/*"
                          onChange={handleProfilePhotoUpload}
                          style={{ display: "none" }}
                        />
                        <label htmlFor="profilePhoto" className="upload-btn">
                          <FaCamera />
                          <span>Upload Photo</span>
                        </label>
                        <p className="help-text">JPG, PNG or GIF. Max size of 5MB.</p>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>LinkedIn Profile URL</label>
                      <input 
                        placeholder="https://linkedin.com/in/yourprofile" 
                        value={linkedinProfile} 
                        onChange={e => setLinkedinProfile(e.target.value)} 
                      />
                    </div>
                  </div>
                )}

                {/* Step 7: Hiring Preferences */}
                {currentStep === 6 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Preferred Candidate Experience</label>
                        <select value={candidateExperience} onChange={e => setCandidateExperience(e.target.value)}>
                          <option value="">Select experience level</option>
                          {experienceOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Hiring Urgency</label>
                        <select value={hiringUrgency} onChange={e => setHiringUrgency(e.target.value)}>
                          <option value="">Select urgency</option>
                          {urgencyOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group full-width">
                        <label>Work Type</label>
                        <div className="checkbox-group">
                          <label className="checkbox-option">
                            <input 
                              type="checkbox" 
                              checked={workType.includes("remote")}
                              onChange={e => {
                                if (e.target.checked) {
                                  setWorkType([...workType, "remote"]);
                                } else {
                                  setWorkType(workType.filter(type => type !== "remote"));
                                }
                              }}
                            />
                            <span>Remote</span>
                          </label>
                          <label className="checkbox-option">
                            <input 
                              type="checkbox" 
                              checked={workType.includes("onsite")}
                              onChange={e => {
                                if (e.target.checked) {
                                  setWorkType([...workType, "onsite"]);
                                } else {
                                  setWorkType(workType.filter(type => type !== "onsite"));
                                }
                              }}
                            />
                            <span>Onsite</span>
                          </label>
                          <label className="checkbox-option">
                            <input 
                              type="checkbox" 
                              checked={workType.includes("hybrid")}
                              onChange={e => {
                                if (e.target.checked) {
                                  setWorkType([...workType, "hybrid"]);
                                } else {
                                  setWorkType(workType.filter(type => type !== "hybrid"));
                                }
                              }}
                            />
                            <span>Hybrid</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="form-actions">
                  <button 
                    type="button" 
                    className="nav-btn prev-btn"
                    onClick={handlePreviousStep}
                    disabled={currentStep === 0}
                  >
                    Previous
                  </button>
                  
                  {steps[currentStep].required ? (
                    <button 
                      type="button" 
                      className="nav-btn next-btn"
                      onClick={handleSaveStep}
                    >
                      {currentStep === steps.length - 1 ? "Save Profile" : "Save & Continue"}
                    </button>
                  ) : (
                    <>
                      <button 
                        type="button" 
                        className="nav-btn next-btn"
                        onClick={handleSaveStep}
                      >
                        {currentStep === steps.length - 1 ? "Save Profile" : "Save & Continue"}
                      </button>
                      <button 
                        type="button" 
                        className="nav-btn skip-btn"
                        onClick={handleSkipStep}
                      >
                        Skip for Now
                      </button>
                    </>
                  )}
                </div>
              </div>
            </form>
          </main>
        </div>
      </div>

      {/* ===================== STYLES ===================== */}
      <style>{`
        * {
          font-family: 'Poppins', sans-serif;
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          background: #071013;
          color: #333;
        }

        .recruiter-root {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .recruiter-layout {
          width: 100%;
          max-width: 1200px;
          height: 90vh;
          display: flex;
          background: #0b1d22;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        /* Sidebar Styles */
        .recruiter-sidebar {
          width: 280px;
          padding: 30px 20px;
          background: linear-gradient(180deg, #071013, #0f2a30);
          color: #e3f2fd;
          display: flex;
          flex-direction: column;
        }

        .logo {
          display: flex;
          align-items: center;
          margin-bottom: 30px;
        }

        .logo-icon {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: #e3f2fd;
          color: #071013;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
          font-size: 1.5rem;
        }

        .logo h2 {
          font-size: 1.8rem;
          font-weight: 700;
        }

        .progress-box {
          margin-bottom: 30px;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .progress-info .percentage {
          font-weight: 600;
          color: #4caf50;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-bar span {
          display: block;
          height: 100%;
          background: linear-gradient(90deg, #4caf50, #2e7d32);
          border-radius: 10px;
          transition: width 0.5s ease;
        }

        .progress-box p {
          font-size: 0.85rem;
          opacity: 0.8;
          margin-top: 5px;
        }

        .sidebar-nav {
          flex: 1;
        }

        .sidebar-nav button {
          width: 100%;
          display: flex;
          align-items: center;
          padding: 15px;
          margin-bottom: 8px;
          border-radius: 12px;
          border: 1px solid rgba(227, 242, 253, 0.1);
          background: transparent;
          color: #e3f2fd;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
        }

        .sidebar-nav button .icon {
          margin-right: 12px;
          font-size: 1.1rem;
        }

        .sidebar-nav button.active,
        .sidebar-nav button:hover:not(:disabled) {
          background: #e3f2fd;
          color: #071013;
          font-weight: 600;
        }

        .sidebar-nav button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .sidebar-nav button.completed {
          border-left: 4px solid #4caf50;
        }

        .required-badge {
          position: absolute;
          right: 10px;
          background: #f44336;
          color: white;
          font-size: 0.7rem;
          padding: 2px 6px;
          border-radius: 10px;
        }

        /* Content Styles */
        .recruiter-content {
          flex: 1;
          background: #f8f9fa;
          padding: 40px;
          overflow-y: auto;
        }

        .card {
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .card-header {
          padding: 25px 30px;
          border-bottom: 1px solid #eee;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-header h2 {
          font-size: 1.8rem;
          color: #071013;
          margin: 0;
        }

        .step-indicator {
          background: #e3f2fd;
          color: #071013;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .card-body {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
        }

        .form-section {
          margin-bottom: 20px;
        }

        /* Form Elements */
        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group.full-width {
          grid-column: span 2;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #333;
        }

        input, textarea, select {
          width: 100%;
          padding: 12px 15px;
          border-radius: 10px;
          border: 1px solid #ddd;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: #4caf50;
          box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2);
        }

        input:disabled {
          background: #f5f5f5;
          color: #777;
        }

        .error {
          color: #f44336;
          font-size: 0.8rem;
          margin-top: 5px;
          display: block;
        }

        .help-text {
          font-size: 0.8rem;
          color: #777;
          margin-top: 5px;
        }

        /* Profile Photo */
        .profile-photo {
          display: flex;
          align-items: center;
          margin-bottom: 30px;
        }

        .photo-preview {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          overflow: hidden;
          background: #f1f1f1;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 20px;
        }

        .photo-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .photo-placeholder {
          font-size: 2.5rem;
          color: #ccc;
        }

        .photo-upload .upload-btn {
          display: inline-flex;
          align-items: center;
          padding: 10px 15px;
          background: #e3f2fd;
          color: #071013;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .photo-upload .upload-btn:hover {
          background: #bbdefb;
        }

        .photo-upload .upload-btn svg {
          margin-right: 8px;
        }

        /* Radio Group */
        .radio-group {
          display: flex;
          gap: 15px;
        }

        .radio-option {
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .radio-option input {
          width: auto;
          margin-right: 5px;
        }

        /* Checkbox Group */
        .checkbox-group {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }

        .checkbox-option {
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .checkbox-option input {
          width: auto;
          margin-right: 5px;
        }

        /* Verification Methods */
        .verification-methods {
          margin-bottom: 20px;
        }

        .method-selector {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 20px;
        }

        .verification-form {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 12px;
        }

        .email-input-group {
          display: flex;
          gap: 10px;
        }

        .email-input-group input {
          flex: 1;
        }

        .send-code-btn {
          background: #4caf50;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0 15px;
          cursor: pointer;
          font-weight: 500;
        }

        .send-code-btn:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }

        .code-input-group {
          display: flex;
          gap: 10px;
        }

        .code-input-group input {
          flex: 1;
        }

        .verify-btn {
          background: #2196f3;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 0 15px;
          cursor: pointer;
          font-weight: 500;
        }

        .verify-btn:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }

        .verification-success {
          display: flex;
          align-items: center;
          color: #4caf50;
          font-weight: 500;
          margin-top: 10px;
        }

        .verification-success svg {
          margin-right: 8px;
        }

        .verification-notice {
          background: #fff3cd;
          border: 1px solid #ffeeba;
          border-radius: 8px;
          padding: 15px;
          margin-top: 20px;
        }

        .verification-notice p {
          margin: 0;
          color: #856404;
        }

        /* Account Type Selection */
        .account-type-selection h4 {
          margin-bottom: 20px;
          color: #333;
        }

        .account-options {
          display: flex;
          gap: 20px;
        }

        .account-option {
          flex: 1;
          border: 2px solid #ddd;
          border-radius: 12px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .account-option:hover {
          border-color: #4caf50;
        }

        .account-option.selected {
          border-color: #4caf50;
          background: #f1f8e9;
        }

        .option-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #e3f2fd;
          color: #071013;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
          font-size: 1.5rem;
        }

        .option-content h5 {
          margin: 0 0 8px 0;
          color: #333;
        }

        .option-content p {
          margin: 0;
          color: #777;
          font-size: 0.9rem;
        }

        /* Form Actions */
        .form-actions {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .nav-btn {
          padding: 12px 24px;
          border-radius: 10px;
          border: none;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .prev-btn {
          background: #f1f1f1;
          color: #333;
        }

        .prev-btn:hover:not(:disabled) {
          background: #e0e0e0;
        }

        .prev-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .next-btn {
          background: #4caf50;
          color: white;
        }

        .next-btn:hover {
          background: #388e3c;
        }

        .skip-btn {
          background: #f44336;
          color: white;
        }

        .skip-btn:hover {
          background: #d32f2f;
        }

        /* Responsive Design */
        @media (max-width: 900px) {
          .recruiter-layout {
            flex-direction: column;
            height: auto;
          }
          
          .recruiter-sidebar {
            width: 100%;
            padding: 20px;
          }
          
          .sidebar-nav {
            display: flex;
            overflow-x: auto;
            gap: 10px;
            padding-bottom: 10px;
          }
          
          .sidebar-nav button {
            min-width: 150px;
          }
          
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .form-group.full-width {
            grid-column: span 1;
          }
          
          .account-options {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
};

export default RecruiterSetup;