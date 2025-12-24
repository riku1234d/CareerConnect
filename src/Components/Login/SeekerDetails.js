import React, { useState, useEffect } from "react";
import { FaUser, FaBriefcase, FaGraduationCap, FaCode, FaProjectDiagram, FaFilePdf, FaCog, FaCheck, FaTimes, FaPlus, FaUpload, FaEye, FaLock, FaUnlock } from "react-icons/fa";

const SeekerDetails = () => {
  /* ===================== STATES ===================== */
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState([
    { id: "basic", title: "Basic Info", completed: false, saved: false, required: true },
    { id: "career", title: "Career", completed: false, saved: false, required: true },
    { id: "education", title: "Education", completed: false, saved: false, required: true },
    { id: "skills", title: "Skills", completed: false, saved: false, required: true },
    { id: "resume", title: "Resume", completed: false, saved: false, required: true },
    { id: "projects", title: "Projects", completed: false, saved: false, required: false },
    { id: "preferences", title: "Preferences", completed: false, saved: false, required: false }
  ]);
  
  const [completionPercentage, setCompletionPercentage] = useState(0);

  // Basic Information
  const [fullName, setFullName] = useState("");
  const [email] = useState("user@example.com");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [currentCity, setCurrentCity] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [basicErrors, setBasicErrors] = useState({});

  // Career Intent
  const [careerType, setCareerType] = useState("");
  const [preferredRole, setPreferredRole] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [careerObjective, setCareerObjective] = useState("");
  const [careerErrors, setCareerErrors] = useState({});

  // Education Details
  const [degree, setDegree] = useState("");
  const [branch, setBranch] = useState("");
  const [college, setCollege] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [educationErrors, setEducationErrors] = useState({});

  // Skills
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [skillLevel, setSkillLevel] = useState("beginner");
  const [skillsErrors, setSkillsErrors] = useState({});

  // Resume Upload
  const [resume, setResume] = useState(null);
  const [resumeTitle, setResumeTitle] = useState("");
  const [resumePreview, setResumePreview] = useState(null);
  const [resumeErrors, setResumeErrors] = useState({});

  // Projects & Experience
  const [projects, setProjects] = useState([]);
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [hasExperience, setHasExperience] = useState(false);
  const [experience, setExperience] = useState("");

  // Preferences
  const [preferredLocations, setPreferredLocations] = useState([]);
  const [newLocation, setNewLocation] = useState("");
  const [expectedSalary, setExpectedSalary] = useState("");
  const [availability, setAvailability] = useState("immediate");

  // Job roles dropdown
  const jobRoles = [
    "Software Engineer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Data Scientist",
    "Product Manager",
    "UI/UX Designer",
    "DevOps Engineer",
    "Other"
  ];

  /* ===================== VALIDATION ===================== */
  const validateBasicInfo = () => {
    const errors = {};
    if (!fullName) errors.fullName = "Full name is required";
    if (!phoneNumber) errors.phoneNumber = "Phone number is required";
    if (!currentCity) errors.currentCity = "Current city is required";
    setBasicErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateCareerIntent = () => {
    const errors = {};
    if (!careerType) errors.careerType = "Career type is required";
    if (!preferredRole && !customRole) errors.preferredRole = "Preferred role is required";
    if (!workMode) errors.workMode = "Work mode is required";
    setCareerErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateEducation = () => {
    const errors = {};
    if (!degree) errors.degree = "Degree is required";
    if (!branch) errors.branch = "Branch is required";
    if (!college) errors.college = "College is required";
    if (!graduationYear) {
      errors.graduationYear = "Graduation year is required";
    } else {
      const year = parseInt(graduationYear);
      const currentYear = new Date().getFullYear();
      if (isNaN(year) || year < 1950 || year > currentYear + 5) {
        errors.graduationYear = "Please enter a valid year";
      }
    }
    setEducationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateSkills = () => {
    const errors = {};
    if (technicalSkills.length < 3) {
      errors.technicalSkills = "At least 3 technical skills are required";
    }
    setSkillsErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateResume = () => {
    const errors = {};
    if (!resume) errors.resume = "Resume is required";
    setResumeErrors(errors);
    return Object.keys(errors).length === 0;
  };

  /* ===================== STEP HANDLERS ===================== */
  const handleSaveStep = () => {
    let isValid = false;
    
    switch (currentStep) {
      case 0: // Basic Information
        isValid = validateBasicInfo();
        break;
      case 1: // Career Intent
        isValid = validateCareerIntent();
        break;
      case 2: // Education Details
        isValid = validateEducation();
        break;
      case 3: // Skills
        isValid = validateSkills();
        break;
      case 4: // Resume Upload
        isValid = validateResume();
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
    alert("Profile Saved Successfully!");
  };

  /* ===================== COMPLETION CALCULATION ===================== */
  useEffect(() => {
    let filled = 0;
    const totalFields = 15; // Approximate total number of required fields

    if (fullName) filled++;
    if (phoneNumber) filled++;
    if (currentCity) filled++;
    if (careerType) filled++;
    if (preferredRole || customRole) filled++;
    if (workMode) filled++;
    if (degree) filled++;
    if (branch) filled++;
    if (college) filled++;
    if (graduationYear) filled++;
    if (technicalSkills.length >= 3) filled++;
    if (resume) filled++;
    if (preferredLocations.length > 0) filled++;
    if (expectedSalary) filled++;
    if (availability) filled++;

    setCompletionPercentage(Math.min(100, Math.round((filled / totalFields) * 100)));
  }, [
    fullName, phoneNumber, currentCity,
    careerType, preferredRole, customRole, workMode,
    degree, branch, college, graduationYear,
    technicalSkills, resume,
    preferredLocations, expectedSalary, availability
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

  const addSkill = (type) => {
    if (!newSkill) return;
    if (type === "technical") {
      setTechnicalSkills([...technicalSkills, { name: newSkill, level: skillLevel }]);
    } else {
      setSoftSkills([...softSkills, newSkill]);
    }
    setNewSkill("");
  };

  const removeSkill = (type, index) => {
    if (type === "technical") {
      const newSkills = [...technicalSkills];
      newSkills.splice(index, 1);
      setTechnicalSkills(newSkills);
    } else {
      const newSkills = [...softSkills];
      newSkills.splice(index, 1);
      setSoftSkills(newSkills);
    }
  };

  const addProject = () => {
    if (!projectTitle) return;
    const newProject = {
      title: projectTitle,
      description: projectDescription,
      techStack: techStack,
      link: projectLink
    };
    setProjects([...projects, newProject]);
    setProjectTitle("");
    setProjectDescription("");
    setTechStack("");
    setProjectLink("");
  };

  const removeProject = (index) => {
    const newProjects = [...projects];
    newProjects.splice(index, 1);
    setProjects(newProjects);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf" && file.size <= 2 * 1024 * 1024) {
      setResume(file);
      setResumePreview(URL.createObjectURL(file));
      if (!resumeTitle) {
        setResumeTitle(file.name.replace('.pdf', ''));
      }
      setResumeErrors({});
    } else {
      setResumeErrors({ resume: "Please upload a PDF file (max 2MB)" });
    }
  };

  const addPreferredLocation = () => {
    if (!newLocation) return;
    setPreferredLocations([...preferredLocations, newLocation]);
    setNewLocation("");
  };

  const removePreferredLocation = (index) => {
    const newLocations = [...preferredLocations];
    newLocations.splice(index, 1);
    setPreferredLocations(newLocations);
  };

  /* ===================== UI ===================== */
  return (
    <>
      <div className="seeker-root">
        <div className="seeker-layout">

          {/* SIDEBAR */}
          <aside className="seeker-sidebar">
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
              <p>Complete your profile to get better job matches</p>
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
          <main className="seeker-content">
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
                          <FaUpload />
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
                        <label>Email Address</label>
                        <input value={email} disabled />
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
                        <label>Current City *</label>
                        <input 
                          placeholder="Enter your current city" 
                          value={currentCity} 
                          onChange={e => setCurrentCity(e.target.value)} 
                        />
                        {basicErrors.currentCity && <span className="error">{basicErrors.currentCity}</span>}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Career Intent */}
                {currentStep === 1 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Career Type *</label>
                        <select value={careerType} onChange={e => setCareerType(e.target.value)}>
                          <option value="">Select career type</option>
                          <option value="internship">Internship</option>
                          <option value="job">Job</option>
                          <option value="both">Both</option>
                        </select>
                        {careerErrors.careerType && <span className="error">{careerErrors.careerType}</span>}
                      </div>
                      <div className="form-group">
                        <label>Preferred Role *</label>
                        <select value={preferredRole} onChange={e => setPreferredRole(e.target.value)}>
                          <option value="">Select a role</option>
                          {jobRoles.map((role, index) => (
                            <option key={index} value={role.toLowerCase()}>{role}</option>
                          ))}
                        </select>
                        {preferredRole === "other" && (
                          <input 
                            placeholder="Enter your role" 
                            value={customRole}
                            onChange={e => setCustomRole(e.target.value)}
                          />
                        )}
                        {careerErrors.preferredRole && <span className="error">{careerErrors.preferredRole}</span>}
                      </div>
                      <div className="form-group">
                        <label>Work Mode *</label>
                        <div className="radio-group">
                          <label className="radio-option">
                            <input 
                              type="radio" 
                              name="workMode" 
                              checked={workMode === "remote"}
                              onChange={() => setWorkMode("remote")}
                            />
                            <span>Remote</span>
                          </label>
                          <label className="radio-option">
                            <input 
                              type="radio" 
                              name="workMode" 
                              checked={workMode === "onsite"}
                              onChange={() => setWorkMode("onsite")}
                            />
                            <span>Onsite</span>
                          </label>
                          <label className="radio-option">
                            <input 
                              type="radio" 
                              name="workMode" 
                              checked={workMode === "hybrid"}
                              onChange={() => setWorkMode("hybrid")}
                            />
                            <span>Hybrid</span>
                          </label>
                        </div>
                        {careerErrors.workMode && <span className="error">{careerErrors.workMode}</span>}
                      </div>
                      <div className="form-group">
                        <label>Career Objective (Optional)</label>
                        <textarea 
                          placeholder="Brief description of your career goals (max 200 characters)" 
                          value={careerObjective} 
                          onChange={e => setCareerObjective(e.target.value)}
                          maxLength="200"
                          rows="3"
                        ></textarea>
                        <p className="char-count">{careerObjective.length}/200</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Education Details */}
                {currentStep === 2 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Degree *</label>
                        <input 
                          placeholder="B.Tech, BCA, MCA, etc." 
                          value={degree} 
                          onChange={e => setDegree(e.target.value)} 
                        />
                        {educationErrors.degree && <span className="error">{educationErrors.degree}</span>}
                      </div>
                      <div className="form-group">
                        <label>Branch / Specialization *</label>
                        <input 
                          placeholder="Computer Science, Electronics, etc." 
                          value={branch} 
                          onChange={e => setBranch(e.target.value)} 
                        />
                        {educationErrors.branch && <span className="error">{educationErrors.branch}</span>}
                      </div>
                      <div className="form-group">
                        <label>College / University Name *</label>
                        <input 
                          placeholder="Enter your college/university name" 
                          value={college} 
                          onChange={e => setCollege(e.target.value)} 
                        />
                        {educationErrors.college && <span className="error">{educationErrors.college}</span>}
                      </div>
                      <div className="form-group">
                        <label>Graduation Year *</label>
                        <input 
                          placeholder="2023" 
                          value={graduationYear} 
                          onChange={e => setGraduationYear(e.target.value)} 
                        />
                        {educationErrors.graduationYear && <span className="error">{educationErrors.graduationYear}</span>}
                      </div>
                      <div className="form-group">
                        <label>CGPA / Percentage (Optional)</label>
                        <input 
                          placeholder="8.5 or 85%" 
                          value={cgpa} 
                          onChange={e => setCgpa(e.target.value)} 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Skills */}
                {currentStep === 3 && (
                  <div className="form-section">
                    <div className="skills-container">
                      <div className="skills-group">
                        <h4>Technical Skills *</h4>
                        <p className="help-text">Add at least 3 technical skills</p>
                        <div className="skill-input">
                          <input 
                            placeholder="Add a technical skill" 
                            value={newSkill} 
                            onChange={e => setNewSkill(e.target.value)} 
                          />
                          <select value={skillLevel} onChange={e => setSkillLevel(e.target.value)}>
                            <option value="beginner">Beginner</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                          </select>
                          <button type="button" onClick={() => addSkill("technical")}>
                            <FaPlus />
                          </button>
                        </div>
                        {skillsErrors.technicalSkills && <span className="error">{skillsErrors.technicalSkills}</span>}
                        <div className="skills-list">
                          {technicalSkills.map((skill, index) => (
                            <div key={index} className="skill-tag">
                              <span>{skill.name} ({skill.level})</span>
                              <button type="button" onClick={() => removeSkill("technical", index)}>
                                <FaTimes />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="skills-group">
                        <h4>Soft Skills (Optional)</h4>
                        <div className="skill-input">
                          <input 
                            placeholder="Add a soft skill" 
                            value={newSkill} 
                            onChange={e => setNewSkill(e.target.value)} 
                          />
                          <button type="button" onClick={() => addSkill("soft")}>
                            <FaPlus />
                          </button>
                        </div>
                        <div className="skills-list">
                          {softSkills.map((skill, index) => (
                            <div key={index} className="skill-tag">
                              <span>{skill}</span>
                              <button type="button" onClick={() => removeSkill("soft", index)}>
                                <FaTimes />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 5: Resume Upload */}
                {currentStep === 4 && (
                  <div className="form-section">
                    <div className="resume-upload">
                      <h4>Upload Resume *</h4>
                      <div className="upload-area">
                        <div className="upload-icon">
                          <FaFilePdf />
                        </div>
                        <p>Upload your resume in PDF format</p>
                        <p className="help-text">PDF files only. Max size: 2MB.</p>
                        <input 
                          type="file" 
                          id="resumeUpload"
                          accept=".pdf"
                          onChange={handleResumeUpload}
                          style={{ display: "none" }}
                        />
                        <label htmlFor="resumeUpload" className="upload-btn">
                          <FaUpload />
                          <span>{resume ? 'Replace Resume' : 'Upload Resume'}</span>
                        </label>
                        {resumeErrors.resume && <span className="error">{resumeErrors.resume}</span>}
                      </div>
                      
                      {resume && (
                        <div className="resume-preview">
                          <div className="resume-file">
                            <div className="file-icon">
                              <FaFilePdf />
                            </div>
                            <div className="file-info">
                              <input 
                                type="text" 
                                placeholder="Resume Title" 
                                value={resumeTitle}
                                onChange={e => setResumeTitle(e.target.value)}
                              />
                              <p className="file-size">{(resume.size / 1024).toFixed(2)} KB</p>
                            </div>
                            <div className="file-actions">
                              <button type="button" onClick={() => window.open(resumePreview, '_blank')}>
                                <FaEye />
                              </button>
                              <button type="button" onClick={() => setResume(null)}>
                                <FaTimes />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 6: Projects & Experience */}
                {currentStep === 5 && (
                  <div className="form-section">
                    <div className="project-form">
                      <h4>Add New Project (Optional)</h4>
                      <div className="form-group">
                        <label>Project Title</label>
                        <input 
                          placeholder="Enter project title" 
                          value={projectTitle} 
                          onChange={e => setProjectTitle(e.target.value)} 
                        />
                      </div>
                      <div className="form-group">
                        <label>Short Project Description</label>
                        <textarea 
                          placeholder="Brief description of your project" 
                          value={projectDescription} 
                          onChange={e => setProjectDescription(e.target.value)}
                          rows="3"
                        ></textarea>
                      </div>
                      <div className="form-group">
                        <label>Tech Stack Used</label>
                        <input 
                          placeholder="React, Node.js, MongoDB, etc." 
                          value={techStack} 
                          onChange={e => setTechStack(e.target.value)} 
                        />
                      </div>
                      <div className="form-group">
                        <label>GitHub / Live Project Link</label>
                        <input 
                          placeholder="https://github.com/username/project" 
                          value={projectLink} 
                          onChange={e => setProjectLink(e.target.value)} 
                        />
                      </div>
                      <button type="button" className="add-btn" onClick={addProject}>
                        <FaPlus />
                        <span>Add Project</span>
                      </button>
                    </div>

                    <div className="projects-list">
                      <h4>Your Projects</h4>
                      {projects.length > 0 ? (
                        <div className="project-cards">
                          {projects.map((project, index) => (
                            <div key={index} className="project-card">
                              <div className="project-header">
                                <h5>{project.title}</h5>
                                <button type="button" onClick={() => removeProject(index)}>
                                  <FaTimes />
                                </button>
                              </div>
                              <p>{project.description}</p>
                              <div className="tech-stack">
                                <span>Tech Stack: {project.techStack}</span>
                              </div>
                              {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer">
                                  View Project
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="empty-state">No projects added yet.</p>
                      )}
                    </div>

                    <div className="experience-section">
                      <h4>Internship / Work Experience (Optional)</h4>
                      <div className="form-check">
                        <input 
                          type="checkbox" 
                          id="hasExperience" 
                          checked={hasExperience}
                          onChange={e => setHasExperience(e.target.checked)}
                        />
                        <label htmlFor="hasExperience">I have internship or work experience</label>
                      </div>
                      {hasExperience && (
                        <div className="form-group">
                          <label>Describe your experience</label>
                          <textarea 
                            placeholder="Company name, role, duration, responsibilities, etc." 
                            value={experience} 
                            onChange={e => setExperience(e.target.value)}
                            rows="4"
                          ></textarea>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 7: Preferences */}
                {currentStep === 6 && (
                  <div className="form-section">
                    <div className="form-grid">
                      <div className="form-group">
                        <label>Expected Stipend / Salary Range (Optional)</label>
                        <input 
                          placeholder="e.g., 5-7 LPA or 20k-30k per month" 
                          value={expectedSalary} 
                          onChange={e => setExpectedSalary(e.target.value)} 
                        />
                      </div>
                      <div className="form-group">
                        <label>Availability (Optional)</label>
                        <select value={availability} onChange={e => setAvailability(e.target.value)}>
                          <option value="immediate">Immediate</option>
                          <option value="1month">1 Month</option>
                          <option value="2months">2 Months</option>
                          <option value="3months">3 Months</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Preferred Locations (Optional)</label>
                      <div className="location-input">
                        <input 
                          placeholder="Add a preferred location" 
                          value={newLocation} 
                          onChange={e => setNewLocation(e.target.value)} 
                        />
                        <button type="button" onClick={addPreferredLocation}>
                          <FaPlus />
                        </button>
                      </div>
                      <div className="locations-list">
                        {preferredLocations.map((location, index) => (
                          <div key={index} className="location-tag">
                            <span>{location}</span>
                            <button type="button" onClick={() => removePreferredLocation(index)}>
                              <FaTimes />
                            </button>
                          </div>
                        ))}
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

        .seeker-root {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .seeker-layout {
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
        .seeker-sidebar {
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
        .seeker-content {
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

        .char-count {
          font-size: 0.8rem;
          color: #777;
          text-align: right;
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

        /* Skills */
        .skills-container {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 30px;
        }

        .skills-group h4 {
          margin-bottom: 15px;
          color: #333;
        }

        .skill-input {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .skill-input button {
          background: #071013;
          color: #e3f2fd;
          border: none;
          border-radius: 8px;
          padding: 0 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .skill-tag {
          display: flex;
          align-items: center;
          background: #f1f3f5;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
        }

        .skill-tag button {
          background: none;
          border: none;
          color: #777;
          margin-left: 8px;
          cursor: pointer;
          padding: 0;
        }

        /* Projects */
        .project-form {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 30px;
        }

        .project-form h4 {
          margin-bottom: 20px;
          color: #333;
        }

        .add-btn {
          display: inline-flex;
          align-items: center;
          background: #4caf50;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px 15px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .add-btn:hover {
          background: #388e3c;
        }

        .add-btn svg {
          margin-right: 8px;
        }

        .projects-list h4 {
          margin-bottom: 20px;
          color: #333;
        }

        .project-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .project-card {
          background: #fff;
          border: 1px solid #eee;
          border-radius: 12px;
          padding: 15px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }

        .project-header h5 {
          margin: 0;
          color: #333;
        }

        .project-header button {
          background: none;
          border: none;
          color: #777;
          cursor: pointer;
        }

        .project-card p {
          margin-bottom: 10px;
          color: #555;
        }

        .tech-stack {
          font-size: 0.85rem;
          color: #777;
          margin-bottom: 10px;
        }

        .project-card a {
          display: inline-block;
          color: #4caf50;
          text-decoration: none;
          font-weight: 500;
        }

        .empty-state {
          text-align: center;
          padding: 20px;
          color: #777;
          font-style: italic;
        }

        .experience-section {
          margin-top: 30px;
        }

        .experience-section h4 {
          margin-bottom: 15px;
          color: #333;
        }

        .form-check {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
        }

        .form-check input {
          width: auto;
          margin-right: 8px;
        }

        /* Resume Upload */
        .resume-upload h4 {
          margin-bottom: 20px;
          color: #333;
        }

        .upload-area {
          border: 2px dashed #ddd;
          border-radius: 12px;
          padding: 30px;
          text-align: center;
          margin-bottom: 20px;
        }

        .upload-icon {
          font-size: 3rem;
          color: #4caf50;
          margin-bottom: 15px;
        }

        .upload-area p {
          margin-bottom: 10px;
          color: #555;
        }

        .upload-area .upload-btn {
          display: inline-flex;
          align-items: center;
          padding: 10px 20px;
          background: #4caf50;
          color: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .upload-area .upload-btn:hover {
          background: #388e3c;
        }

        .upload-area .upload-btn svg {
          margin-right: 8px;
        }

        .resume-preview {
          margin-top: 20px;
        }

        .resume-file {
          display: flex;
          align-items: center;
          padding: 15px;
          background: #f9f9f9;
          border-radius: 10px;
        }

        .file-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: #ffebee;
          color: #d32f2f;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 15px;
        }

        .file-info {
          flex: 1;
        }

        .file-info input {
          margin-bottom: 5px;
        }

        .file-info .file-size {
          font-size: 0.85rem;
          color: #777;
        }

        .file-actions {
          display: flex;
          gap: 10px;
        }

        .file-actions button {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #f1f1f1;
          border: none;
          color: #555;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .file-actions button:hover {
          background: #e0e0e0;
        }

        /* Preferences */
        .location-input {
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
        }

        .location-input button {
          background: #071013;
          color: #e3f2fd;
          border: none;
          border-radius: 8px;
          padding: 0 10px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .locations-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .location-tag {
          display: flex;
          align-items: center;
          background: #f1f3f5;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
        }

        .location-tag button {
          background: none;
          border: none;
          color: #777;
          margin-left: 8px;
          cursor: pointer;
          padding: 0;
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
          .seeker-layout {
            flex-direction: column;
            height: auto;
          }
          
          .seeker-sidebar {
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
          
          .skills-container {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
};

export default SeekerDetails;