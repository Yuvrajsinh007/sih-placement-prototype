import React, { useState, useMemo } from 'react';

// --- ICONS (as simple functional components) ---
const BriefcaseIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>;
const UserIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const BuildingIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16"/><path d="M2 10h20"/><path d="M6 10V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6"/><path d="M10 10v12"/><path d="M14 10v12"/></svg>;
const CheckCircleIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>;
const XCircleIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>;
const ClockIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const BarChartIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>;
const LogOutIcon = ({className="w-6 h-6"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;
const EditIcon = ({className="w-4 h-4"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const LinkIcon = ({className="w-4 h-4"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"></path></svg>;
const SparklesIcon = ({className="w-4 h-4"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L14.39 8.36L21 9.61L16.21 14.21L17.62 21L12 17.77L6.38 21L7.79 14.21L3 9.61L9.61 8.36L12 2z"/></svg>;
const CopyIcon = ({className="w-4 h-4"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>;
const DownloadIcon = ({className="w-4 h-4"}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>;


// --- SIMULATED GEMINI API ---
// This function simulates calling the Gemini API to generate a cover letter.
const generateCoverLetter = async (student, internship) => {
    // ... existing Gemini API simulation code ...
    return new Promise(resolve => {
        setTimeout(() => {
            const response = `Dear Hiring Manager at ${internship.companyName},\n\nI am writing to express my enthusiastic interest in the ${internship.title} position...`;
            resolve(response);
        }, 1500);
    });
};

// This function simulates calling the Gemini API to summarize an applicant.
const summarizeApplicant = async (student, internship) => {
    // ... existing Gemini API simulation code ...
     return new Promise(resolve => {
        setTimeout(() => {
            const matchingSkills = student.details.skills.filter(s => internship.skills.includes(s));
            let summary = `**Applicant Summary for ${internship.title}:**\n\n* **Strong Match:** Candidate possesses key required skills...`;
            resolve(summary);
        }, 1500);
    });
};


// --- ENHANCED DUMMY DATA ---
const COLLEGES = [
    { id: 1, name: 'National Institute of Technology, Metroville' },
    { id: 2, name: 'Global Tech University' },
];

const USERS = {
    student: { id: 1, name: 'Priya Sharma', role: 'Student', collegeId: 1, details: { branch: 'Computer Science', year: 4, cgpa: 8.9, skills: ['React', 'Node.js', 'MongoDB', 'UI/UX Design'], projects: ['E-commerce Website', 'Portfolio App'], certificates: [], resumeUrl: null, resumeFileName: "" } },
    company: { id: 101, name: 'Innovate Inc.', role: 'Company', approvedColleges: [] },
    faculty: { id: 201, name: 'Dr. Ramesh Kumar', role: 'Faculty', collegeId: 1 },
    faculty2: { id: 202, name: 'Prof. Anita Desai', role: 'Faculty', collegeId: 1 },
    placement_cell: { id: 301, name: 'NIT Placement Admin', role: 'Placement Cell', collegeId: 1, partnershipRequests: [] },
};

const initialInternships = [
    { id: 1, title: 'Frontend Developer Intern', companyId: 101, companyName: 'Innovate Inc.', stipend: '₹25,000/month', skills: ['React', 'Tailwind CSS'], verificationStatus: 'Pending', assignedMentorId: null, collegeId: 1 },
    { id: 2, title: 'Data Science Intern', companyId: 102, companyName: 'Data Insights', stipend: '₹35,000/month', skills: ['Python', 'Machine Learning'], verificationStatus: 'Verified', assignedMentorId: 202, collegeId: 1, aiRecommended: true },
    { id: 3, title: 'Backend Engineer', companyId: 103, companyName: 'Cyber Systems', stipend: '₹30,000/month', skills: ['Node.js', 'SQL'], verificationStatus: 'Verified', assignedMentorId: 201, collegeId: 1 },
];

const initialApplications = [
    { id: 1001, studentId: 1, studentName: 'Priya Sharma', internshipId: 2, internshipTitle: 'Data Science Intern', status: 'Mentor Approval', companyFeedback: 'Excellent profile, strong projects.', mentorRejectionReason: null, interviewLink: null },
    { id: 1002, studentId: 1, studentName: 'Priya Sharma', internshipId: 3, internshipTitle: 'Backend Engineer', status: 'Interview Scheduled', companyFeedback: null, mentorRejectionReason: null, interviewLink: 'https://meet.google.com/xyz-abc' },
    { id: 1003, studentId: 1, studentName: 'Priya Sharma', internshipId: 1, internshipTitle: 'Frontend Developer Intern', status: 'Completed', companyFeedback: 'Priya was an exceptional intern. She quickly became a valuable member of our team and contributed significantly to our project.', mentorRejectionReason: null, interviewLink: null },
];

const APPLICATION_STATUS_FLOW = [
    'Submitted',
    'Shortlisted by Company',
    'Mentor Approval',
    'Interview Scheduled',
    'Selected',
    'Completed'
];

// --- MAIN APP COMPONENT ---
export default function App() {
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState(USERS);
    const [internships, setInternships] = useState(initialInternships);
    const [applications, setApplications] = useState(initialApplications);
    const [modal, setModal] = useState(null); // To control all modals

    // --- State derived from props/state ---
    const student = useMemo(() => users.student, [users.student]);
    const placementCell = useMemo(() => users.placement_cell, [users.placement_cell]);
    const company = useMemo(() => users.company, [users.company]);
    const facultyMembers = useMemo(() => [users.faculty, users.faculty2], [users]);

    // --- HANDLER FUNCTIONS ---
    const handleLogin = (roleKey) => setCurrentUser(users[roleKey]);
    const handleLogout = () => setCurrentUser(null);
    const closeModal = () => setModal(null);
    
    // Actions performed by various roles
    const requestPartnership = (collegeId) => {
        const isAlreadyRequested = users.placement_cell.partnershipRequests.some(req => req.companyId === company.id && req.collegeId === collegeId);
        if (isAlreadyRequested) {
            alert('Partnership request already sent for this college.');
            return;
        }
        setUsers(prev => ({...prev, placement_cell: {...prev.placement_cell, partnershipRequests: [...prev.placement_cell.partnershipRequests, {companyId: company.id, companyName: company.name, collegeId: collegeId}]} }));
        alert('Partnership request sent!');
    };
    
    const approvePartnership = (companyId) => {
        setUsers(prev => ({
            ...prev,
            company: {...prev.company, approvedColleges: [...prev.company.approvedColleges, placementCell.collegeId]},
            placement_cell: {...prev.placement_cell, partnershipRequests: prev.placement_cell.partnershipRequests.filter(req => req.companyId !== companyId)}
        }));
    };
    
    const postInternship = (newInternshipData) => {
        const newInternship = {
            id: Date.now(),
            ...newInternshipData,
            companyId: currentUser.id,
            companyName: currentUser.name,
            collegeId: currentUser.approvedColleges[0],
            verificationStatus: 'Pending',
            assignedMentorId: null,
        };
        setInternships(prev => [...prev, newInternship]);
        closeModal();
    };

    const verifyAndAssignMentor = (internshipId, mentorId) => {
        setInternships(internships.map(i => i.id === internshipId ? {...i, verificationStatus: 'Verified', assignedMentorId: parseInt(mentorId)} : i));
        closeModal();
    };

    const applyForInternship = (internship) => {
        if (!student.details.resumeUrl) {
            alert("Please upload your resume in your profile before applying.");
            return;
        }
        if (applications.some(app => app.internshipId === internship.id && app.studentId === student.id)) {
            alert("Already applied!");
            return;
        }
        const newApp = { id: Date.now(), studentId: student.id, studentName: student.name, internshipId: internship.id, internshipTitle: internship.title, status: 'Submitted' };
        setApplications(prev => [...prev, newApp]);
        alert('Application successful!');
    };

    const updateApplication = (appId, updates) => {
         setApplications(apps => apps.map(app => app.id === appId ? { ...app, ...updates } : app));
         closeModal();
    };

    const editStudentProfile = (newDetails) => {
        setUsers(prev => ({...prev, student: {...prev.student, details: newDetails}}));
        closeModal();
    };

    const openUpdateModal = (application, action) => {
        setModal({ type: 'UPDATE_APP_STATUS', data: { application, action } });
    };

    // --- GEMINI API MODAL HANDLERS ---
    const handleGenerateCoverLetter = async (internship) => {
        setModal({ type: 'GEMINI_RESPONSE', data: { title: '✨ AI Cover Letter Generator', content: null } });
        const letter = await generateCoverLetter(student, internship);
        setModal({ type: 'GEMINI_RESPONSE', data: { title: '✨ AI Cover Letter Generator', content: letter } });
    };

    const handleSummarizeApplicant = async (application) => {
        const applicantStudent = users.student; // In a real app, you'd fetch this student's data
        const internship = internships.find(i => i.id === application.internshipId);
        setModal({ type: 'GEMINI_RESPONSE', data: { title: `✨ AI Summary for ${application.studentName}`, content: null } });
        const summary = await summarizeApplicant(applicantStudent, internship);
        setModal({ type: 'GEMINI_RESPONSE', data: { title: `✨ AI Summary for ${application.studentName}`, content: summary } });
    };


    if (!currentUser) {
        return <LoginScreen onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-gray-100 font-sans">
            <Navbar user={currentUser} onLogout={handleLogout} />
            <main className="p-4 md:p-8 max-w-7xl mx-auto">
                {currentUser.role === 'Student' && <StudentDashboard student={student} internships={internships} applications={applications} onApply={applyForInternship} onEditProfile={() => setModal({type: 'EDIT_PROFILE', data: student.details})} onGenerateCoverLetter={handleGenerateCoverLetter} onShowCertificate={(app) => setModal({type: 'CERTIFICATE', data: app})} onViewResume={() => setModal({type: 'VIEW_RESUME', data: student.details})}/>}
                {currentUser.role === 'Company' && <CompanyDashboard company={company} internships={internships} applications={applications} onPostInternship={() => setModal({type: 'POST_INTERNSHIP'})} onOpenUpdateModal={openUpdateModal} colleges={COLLEGES} onRequestPartnership={requestPartnership} onSummarizeApplicant={handleSummarizeApplicant} partnershipRequests={placementCell.partnershipRequests} />}
                {currentUser.role === 'Faculty' && <FacultyDashboard faculty={currentUser} internships={internships} applications={applications} onOpenUpdateModal={openUpdateModal} onShowCertificate={(app) => setModal({type: 'CERTIFICATE', data: app})} />}
                {currentUser.role === 'Placement Cell' && <PlacementCellDashboard placementCell={placementCell} internships={internships} facultyMembers={facultyMembers} onApprovePartnership={approvePartnership} onOpenVerifyModal={(internship) => setModal({type: 'VERIFY_INTERNSHIP', data: internship})} onVerifyAndAssign={verifyAndAssignMentor}/>}
            </main>
            
            {/* --- MODAL CONTROLLER --- */}
            {modal?.type === 'EDIT_PROFILE' && <EditProfileModal details={modal.data} onClose={closeModal} onSave={editStudentProfile} />}
            {modal?.type === 'POST_INTERNSHIP' && <PostInternshipModal onClose={closeModal} onPost={postInternship} />}
            {modal?.type === 'VERIFY_INTERNSHIP' && <VerifyInternshipModal internship={modal.data} facultyMembers={facultyMembers} onClose={closeModal} onSave={verifyAndAssignMentor} />}
            {modal?.type === 'UPDATE_APP_STATUS' && <UpdateApplicationModal application={modal.data.application} action={modal.data.action} onClose={closeModal} onSave={updateApplication} internship={internships.find(i=>i.id === modal.data.application.internshipId)}/>}
            {modal?.type === 'GEMINI_RESPONSE' && <GeminiResponseModal title={modal.data.title} content={modal.data.content} onClose={closeModal} />}
            {modal?.type === 'CERTIFICATE' && <CertificateModal application={modal.data} internship={internships.find(i => i.id === modal.data.internshipId)} student={student} onClose={closeModal}/>}
            {modal?.type === 'VIEW_RESUME' && <ResumeViewerModal studentDetails={modal.data} onClose={closeModal} />}
        </div>
    );
}


// --- LOGIN & NAVBAR ---
function LoginScreen({ onLogin }) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
            <div className="text-center p-10 bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl max-w-2xl w-full">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">Campus Internship Platform</h1>
                <p className="text-gray-600 mb-8 text-lg">Your Gateway to Professional Growth</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <RoleButton icon={<UserIcon />} role="Student" onClick={() => onLogin('student')} />
                    <RoleButton icon={<BuildingIcon />} role="Company" onClick={() => onLogin('company')} />
                    <RoleButton icon={<UserIcon />} role="Faculty" onClick={() => onLogin('faculty')} />
                    <RoleButton icon={<BriefcaseIcon />} role="Placement Cell" onClick={() => onLogin('placement_cell')} />
                </div>
            </div>
        </div>
    );
}
function RoleButton({ icon, role, onClick }) {
    return (
        <button onClick={onClick} className="flex items-center justify-center w-full p-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105 shadow-lg">
            <div className="mr-3">{icon}</div>
            <span className="font-semibold text-lg">{role}</span>
        </button>
    );
}
function Navbar({ user, onLogout }) {
    return (
        <header className="bg-white shadow-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-3">
                <div className="flex items-center space-x-3">
                    <BriefcaseIcon className="text-indigo-600" />
                    <span className="font-bold text-xl text-gray-800">Campus Placement</span>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-gray-600 hidden sm:block">Welcome, <span className="font-semibold text-indigo-600">{user.name}</span></span>
                    <button onClick={onLogout} className="flex items-center text-gray-500 hover:text-indigo-600 p-2 rounded-full hover:bg-gray-100">
                        <LogOutIcon />
                    </button>
                </div>
            </div>
        </header>
    );
}

// --- STUDENT DASHBOARD & COMPONENTS ---
function StudentDashboard({ student, internships, applications, onApply, onEditProfile, onGenerateCoverLetter, onShowCertificate, onViewResume }) {
    const verifiedInternships = internships.filter(i => i.verificationStatus === 'Verified' && i.collegeId === student.collegeId);
    const myApplications = applications.filter(a => a.studentId === student.id);

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
                <StudentProfileCard student={student} onEditProfile={onEditProfile} onViewResume={onViewResume} />
            </div>
            <div className="lg:col-span-2 space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">My Applications</h2>
                    <div className="space-y-4">
                        {myApplications.length > 0 ? myApplications.map(app => (
                            <ApplicationStatusTimeline key={app.id} userRole="Student" application={app} internship={internships.find(i => i.id === app.internshipId)} onShowCertificate={onShowCertificate} />
                        )) : <p className='text-gray-500 bg-white p-4 rounded-lg shadow'>You have not applied to any internships yet.</p>}
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Internship Opportunities</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {verifiedInternships.map(internship => (
                            <InternshipCard key={internship.id} internship={internship} onApply={onApply} applications={applications} student={student} onGenerateCoverLetter={onGenerateCoverLetter} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
function StudentProfileCard({ student, onEditProfile, onViewResume }) {
    return (
        <div className="bg-white rounded-lg shadow-lg p-6 sticky top-24">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
                    <p className="text-gray-600">{student.details.branch}</p>
                </div>
                <button onClick={onEditProfile} className="text-indigo-600 hover:text-indigo-800 p-2 rounded-full hover:bg-indigo-50"><EditIcon /></button>
            </div>
            <div className="mt-6 space-y-4">
                 <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {student.details.skills.map(skill => <span key={skill} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">{skill}</span>)}
                    </div>
                </div>
                <div>
                     <h3 className="font-semibold text-gray-700 mb-2">Resume</h3>
                     {student.details.resumeUrl ? (
                        <button onClick={onViewResume} className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                            View Resume
                        </button>
                     ) : (
                        <p className="text-sm text-gray-500 bg-gray-50 p-3 rounded-md">Please upload your resume by clicking the edit button.</p>
                     )}
                </div>
            </div>
        </div>
    );
}
function InternshipCard({ internship, onApply, applications, student, onGenerateCoverLetter }) {
  const hasApplied = applications.some(app => app.internshipId === internship.id && app.studentId === student.id);
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
      <div>
        {internship.aiRecommended && <div className="text-xs text-purple-800 bg-purple-100 font-bold px-2 py-1 rounded-full inline-block mb-2">✨ AI Recommended</div>}
        <h3 className="text-xl font-bold text-gray-800">{internship.title}</h3>
        <p className="text-gray-600 font-semibold">{internship.companyName}</p>
        <p className="text-green-600 font-bold my-2">{internship.stipend}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {internship.skills.map(skill => <span key={skill} className="bg-gray-200 text-gray-800 text-xs font-medium px-2 py-1 rounded-md">{skill}</span>)}
        </div>
      </div>
      <div className="flex gap-2 mt-6">
          <button onClick={() => onGenerateCoverLetter(internship)} className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors">
              <SparklesIcon /> Generate Cover Letter
          </button>
          <button onClick={() => onApply(internship)} disabled={hasApplied} className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition-colors ${hasApplied ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
            {hasApplied ? 'Applied' : 'Apply'}
          </button>
      </div>
    </div>
  );
}
function ApplicationStatusTimeline({ userRole, application, internship, onShowCertificate }) {
    const currentStatusIndex = APPLICATION_STATUS_FLOW.indexOf(application.status);
    const isRejected = application.status.toLowerCase().includes('rejected') || application.status.toLowerCase().includes('not selected');

    return (
        <div className="bg-white p-5 rounded-lg shadow-md">
            <h3 className="font-bold text-lg text-gray-800">{internship?.title || application.internshipTitle}</h3>
            <p className="text-sm text-gray-500 mb-4">{internship?.companyName}</p>
            
            {isRejected ? (
                 <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-center">
                    <p className="font-semibold text-red-700">{application.status}</p>
                    {application.mentorRejectionReason && <p className="text-sm text-red-600 mt-1">Reason: {application.mentorRejectionReason}</p>}
                    {application.companyFeedback && <p className="text-sm text-red-600 mt-1">Feedback: {application.companyFeedback}</p>}
                 </div>
            ) : application.status === 'Completed' ? (
                <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-bold text-green-800">Internship Completed!</h4>
                    <p className="text-sm text-gray-600 mt-2 mb-4"><strong>Company Feedback:</strong> "{application.companyFeedback}"</p>
                     {userRole === 'Student' ? (
                        <button onClick={() => onShowCertificate(application)} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 flex items-center justify-center gap-2 mx-auto">
                            <DownloadIcon /> View Certificate
                        </button>
                    ) : (
                        <p className="text-sm font-semibold text-green-700 bg-green-200 px-3 py-1 rounded-full">Certificate issued to student.</p>
                    )}
                </div>
            ) : (
                <div className="flex items-center mt-2">
                    {APPLICATION_STATUS_FLOW.map((status, index) => (
                        <React.Fragment key={status}>
                            <div className="flex flex-col items-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index <= currentStatusIndex ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-600'}`}>
                                    {index <= currentStatusIndex ? <CheckCircleIcon className="w-5 h-5" /> : <ClockIcon className="w-5 h-5"/>}
                                </div>
                                <p className={`text-xs mt-1 text-center ${index <= currentStatusIndex ? 'text-gray-700 font-semibold' : 'text-gray-500'}`}>{status.replace(' by Company', '')}</p>
                            </div>
                            {index < APPLICATION_STATUS_FLOW.length - 1 && <div className={`flex-auto border-t-2 ${index < currentStatusIndex ? 'border-green-500' : 'border-gray-300'}`}></div>}
                        </React.Fragment>
                    ))}
                </div>
            )}
            
            {application.status === 'Interview Scheduled' && application.interviewLink && (
                 userRole === 'Student' ? (
                    <a href={application.interviewLink} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 w-full bg-blue-100 text-blue-700 p-2 rounded-lg hover:bg-blue-200 font-semibold text-sm">
                        <LinkIcon /> Join Interview
                    </a>
                 ) : (
                    <div className="mt-4 text-center text-sm font-semibold text-blue-700 bg-blue-100 p-2 rounded-lg">Interview link sent to student.</div>
                 )
            )}
        </div>
    );
}

// --- OTHER DASHBOARDS (COMPANY, FACULTY, PLACEMENT) ---
function CompanyDashboard({ company, colleges, onRequestPartnership, onPostInternship, internships, applications, onOpenUpdateModal, onSummarizeApplicant, partnershipRequests }) {
    if (company.approvedColleges.length === 0) {
        return <CompanyPartnershipScreen company={company} colleges={colleges} onRequestPartnership={onRequestPartnership} partnershipRequests={partnershipRequests} />;
    }
    const myInternships = internships.filter(i => i.companyId === company.id);
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Company Dashboard</h2>
                <button onClick={onPostInternship} className="bg-indigo-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow">Post New Internship</button>
            </div>
            <div className="space-y-6">
                {myInternships.map(internship => (
                    <div key={internship.id} className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold">{internship.title} - <span className={`text-sm font-medium ${internship.verificationStatus === 'Verified' ? 'text-green-600' : 'text-yellow-600'}`}>{internship.verificationStatus}</span></h3>
                        <div className="mt-4 space-y-3">
                            {applications.filter(a => a.internshipId === internship.id).map(app => (
                                <ApplicantCard key={app.id} application={app} onOpenUpdateModal={onOpenUpdateModal} onSummarizeApplicant={onSummarizeApplicant} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
function ApplicantCard({ application, onOpenUpdateModal, onSummarizeApplicant }) {
    // Determine which actions are available based on status
    const actions = {
        'Submitted': [
            { label: 'Shortlist', action: 'Shortlisted by Company', style: 'bg-green-500' },
            { label: 'Reject', action: 'Rejected by Company', style: 'bg-red-500' }
        ],
        'Mentor Approval': [
             { label: 'Schedule Interview', action: 'Interview Scheduled', style: 'bg-blue-500' }
        ],
        'Interview Scheduled': [
            { label: 'Select', action: 'Selected', style: 'bg-purple-500' },
            { label: 'Reject Post-Interview', action: 'Not Selected', style: 'bg-red-500' }
        ],
        'Selected': [
            { label: 'Mark as Completed', action: 'Completed', style: 'bg-teal-500'}
        ]
    };

    return (
        <div className="border p-4 rounded-lg flex justify-between items-center bg-gray-50">
            <div>
                <p className="font-semibold text-gray-800">{application.studentName}</p>
                <p className="text-sm text-gray-500">Status: <span className="font-medium text-indigo-600">{application.status}</span></p>
            </div>
            <div className="flex gap-2 items-center">
                <button onClick={() => onSummarizeApplicant(application)} className="bg-gray-200 text-gray-700 text-sm py-1 px-3 rounded-md hover:bg-gray-300 flex items-center gap-1"><SparklesIcon className="w-3 h-3"/>Summarize</button>
                {actions[application.status]?.map(actionInfo => (
                    <button key={actionInfo.label} onClick={() => onOpenUpdateModal(application, actionInfo.action)} className={`${actionInfo.style} text-white text-sm py-1 px-3 rounded-md hover:opacity-80`}>
                        {actionInfo.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
function CompanyPartnershipScreen({ company, colleges, onRequestPartnership, partnershipRequests }) {
     return (
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <h2 className="text-3xl font-bold text-gray-800">Partner with Colleges</h2>
            <p className="text-gray-600 mt-2 mb-6">Apply to partner with a college to post internship opportunities for their students.</p>
            <div className="space-y-4 max-w-lg mx-auto">
                {colleges.map(college => {
                    const hasRequested = partnershipRequests.some(req => req.companyId === company.id && req.collegeId === college.id);
                    return (
                        <div key={college.id} className="border p-4 rounded-lg flex justify-between items-center">
                            <p className="font-semibold">{college.name}</p>
                            <button 
                                onClick={() => onRequestPartnership(college.id)} 
                                disabled={hasRequested}
                                className={`py-2 px-4 rounded-lg font-semibold transition-colors ${
                                    hasRequested 
                                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                }`}
                            >
                                {hasRequested ? 'Requested' : 'Request Partnership'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
     );
}
function FacultyDashboard({ faculty, applications, internships, onOpenUpdateModal, onShowCertificate }) {
    const menteesApplications = applications.filter(app => {
        const internship = internships.find(i => i.id === app.internshipId);
        return internship?.assignedMentorId === faculty.id;
    });

    const pendingApprovals = menteesApplications.filter(app => app.status === 'Shortlisted by Company');
    
    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">Faculty Dashboard</h2>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Pending Approvals</h3>
                 <div className="space-y-4">
                    {pendingApprovals.length > 0 ? pendingApprovals.map(app => (
                        <div key={app.id} className="border p-4 rounded-lg flex justify-between items-center bg-yellow-50">
                            <div>
                                <p className="font-semibold">{app.studentName}</p>
                                <p className="text-sm text-gray-600">for {app.internshipTitle}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => onOpenUpdateModal(app, 'Mentor Approval')} className="bg-green-500 text-white py-1 px-3 rounded-md">Approve</button>
                                <button onClick={() => onOpenUpdateModal(app, 'Rejected by Mentor')} className="bg-red-500 text-white py-1 px-3 rounded-md">Reject</button>
                            </div>
                        </div>
                    )) : <p className="text-gray-500">No pending approvals.</p>}
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">Mentees' Application Progress</h3>
                <div className="space-y-4">
                    {menteesApplications.length > 0 ? menteesApplications.map(app => (
                        <ApplicationStatusTimeline key={app.id} userRole="Faculty" application={app} internship={internships.find(i => i.id === app.internshipId)} onShowCertificate={onShowCertificate} />
                    )) : <p className="text-gray-500">No applications from your mentees yet.</p>}
                </div>
            </div>
        </div>
    );
}
function PlacementCellDashboard({ placementCell, internships, facultyMembers, onApprovePartnership, onOpenVerifyModal }) {
    const pendingCompanies = placementCell.partnershipRequests;
    const pendingInternships = internships.filter(i => i.verificationStatus === 'Pending' && i.collegeId === placementCell.collegeId);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800">Placement Cell Dashboard</h2>
            <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4">Company Partnership Requests</h3>
                        <div className="space-y-3">
                            {pendingCompanies.length > 0 ? pendingCompanies.map(req => (
                                <div key={req.companyId} className="border p-3 rounded-lg flex justify-between items-center">
                                    <p className="font-semibold">{req.companyName}</p>
                                    <button onClick={() => onApprovePartnership(req.companyId)} className="bg-green-500 text-white text-sm py-1 px-3 rounded hover:bg-green-600">Approve</button>
                                </div>
                            )) : <p className="text-gray-500">No new requests.</p>}
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="text-xl font-bold mb-4">Verify Internships & Assign Mentors</h3>
                        <div className="space-y-3">
                            {pendingInternships.length > 0 ? pendingInternships.map(internship => (
                               <div key={internship.id} className="border p-3 rounded-lg flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{internship.title}</p>
                                        <p className="text-sm text-gray-500">{internship.companyName}</p>
                                    </div>
                                    <button onClick={() => onOpenVerifyModal(internship)} className="bg-blue-500 text-white text-sm py-1 px-3 rounded hover:bg-blue-600">
                                        Verify & Assign
                                    </button>
                               </div>
                            )) : <p className="text-gray-500">No internships to verify.</p>}
                        </div>
                    </div>
                </div>
                {/* Right Column */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                   <h3 className="text-xl font-bold mb-4">Placement Analytics</h3>
                   <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-blue-50 p-4 rounded-lg"><p className="text-3xl font-bold text-blue-600">1200</p><p className="text-sm text-gray-600">Total Students</p></div>
                      <div className="bg-green-50 p-4 rounded-lg"><p className="text-3xl font-bold text-green-600">45</p><p className="text-sm text-gray-600">Active Internships</p></div>
                      <div className="bg-purple-50 p-4 rounded-lg"><p className="text-3xl font-bold text-purple-600">32</p><p className="text-sm text-gray-600">Placed This Month</p></div>
                      <div className="bg-yellow-50 p-4 rounded-lg"><p className="text-3xl font-bold text-yellow-600">18</p><p className="text-sm text-gray-600">Interviews Scheduled</p></div>
                   </div>
                   <div className="mt-6">
                        {/* Mock Chart */}
                        <p className="font-semibold mb-2">Placement Rate by Department</p>
                        <div className="space-y-2">
                           <div className="w-full bg-gray-200 rounded-full h-4"><div className="bg-indigo-600 h-4 rounded-full" style={{width: '85%'}}></div><p className="text-xs -mt-4 ml-2 text-white">CS (85%)</p></div>
                           <div className="w-full bg-gray-200 rounded-full h-4"><div className="bg-indigo-600 h-4 rounded-full" style={{width: '70%'}}></div><p className="text-xs -mt-4 ml-2 text-white">Mech (70%)</p></div>
                           <div className="w-full bg-gray-200 rounded-full h-4"><div className="bg-indigo-600 h-4 rounded-full" style={{width: '78%'}}></div><p className="text-xs -mt-4 ml-2 text-white">Elec (78%)</p></div>
                        </div>
                   </div>
                </div>
            </div>
        </div>
    );
}

// --- MODALS ---
function Modal({ children, title, onClose, size = 'lg' }) {
    const sizeClasses = {
        lg: 'max-w-lg',
        xl: 'max-w-xl',
        '2xl': 'max-w-2xl',
        '4xl': 'max-w-4xl'
    };
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50" onClick={onClose}>
            <div className={`bg-white rounded-lg shadow-2xl ${sizeClasses[size]} w-full relative transform transition-all`} onClick={e => e.stopPropagation()}>
                <div className="p-4 border-b flex justify-between items-center">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl">&times;</button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
}
function EditProfileModal({ details, onClose, onSave }) {
    const [fileName, setFileName] = useState(details.resumeFileName || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newDetails = {
            ...details,
            skills: formData.get('skills').split(',').map(s => s.trim()),
            projects: formData.get('projects').split(',').map(p => p.trim()),
            // Simulate file upload by setting a mock URL and the file name
            resumeUrl: fileName ? 'mock_resume.pdf' : details.resumeUrl, 
            resumeFileName: fileName,
        };
        onSave(newDetails);
    };
    
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFileName(e.target.files[0].name);
        }
    }

    return (
        <Modal title="Edit Profile" onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Skills (comma-separated)</label>
                    <input name="skills" defaultValue={details.skills.join(', ')} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700">Projects (comma-separated)</label>
                    <input name="projects" defaultValue={details.projects.join(', ')} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Upload Resume (PDF)</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                        <div className="space-y-1 text-center">
                            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            <div className="flex text-sm text-gray-600">
                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                    <span>Upload a file</span>
                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
                                </label>
                                <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PDF up to 10MB</p>
                            {fileName && <p className="text-sm font-semibold text-green-600 pt-2">Selected: {fileName}</p>}
                        </div>
                    </div>
                </div>
                <div className="flex justify-end gap-2 pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                    <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700">Save</button>
                </div>
            </form>
        </Modal>
    );
}
function PostInternshipModal({ onClose, onPost }) {
    const handleSubmit = e => {
        e.preventDefault();
        const formData = new FormData(e.target);
        onPost({
            title: formData.get('title'),
            stipend: formData.get('stipend'),
            skills: formData.get('skills').split(',').map(s=>s.trim()),
        });
    };
     return (
        <Modal title="Post New Internship" onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                 <input name="title" placeholder="Internship Title" required className="w-full border p-2 rounded-md"/>
                 <input name="stipend" placeholder="Stipend" required className="w-full border p-2 rounded-md"/>
                 <input name="skills" placeholder="Required Skills (comma-separated)" required className="w-full border p-2 rounded-md"/>
                 <div className="flex justify-end gap-2 pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                    <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700">Post</button>
                </div>
            </form>
        </Modal>
    );
}
function VerifyInternshipModal({ internship, facultyMembers, onClose, onSave }) {
    const [selectedMentor, setSelectedMentor] = useState('');
    const handleSave = () => {
        if (!selectedMentor) {
            alert('Please select a mentor.');
            return;
        }
        onSave(internship.id, selectedMentor);
    };
    return (
        <Modal title={`Verify: ${internship.title}`} onClose={onClose}>
            <div className="space-y-4">
                <p>Select a faculty mentor to assign to this internship posting.</p>
                <select onChange={(e) => setSelectedMentor(e.target.value)} value={selectedMentor} className="w-full border p-2 rounded-md mb-2">
                    <option value="">Select Mentor</option>
                    {facultyMembers.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                </select>
                <div className="flex justify-end gap-2 pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                    <button onClick={handleSave} className="bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700">Verify & Assign</button>
                </div>
            </div>
        </Modal>
    );
}

function UpdateApplicationModal({ application, action, onClose, onSave, internship }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const updates = { status: action };
        
        if (action === 'Interview Scheduled') {
            updates.interviewLink = formData.get('interviewLink');
        }
        if (['Not Selected', 'Rejected by Company', 'Completed'].includes(action)) {
            updates.companyFeedback = formData.get('feedback');
        }
         if (action === 'Rejected by Mentor') {
            updates.mentorRejectionReason = formData.get('feedback');
        }

        onSave(application.id, updates);
    };

    const requiresInput = ['Interview Scheduled', 'Not Selected', 'Rejected by Company', 'Rejected by Mentor', 'Completed'].includes(action);
    const inputLabel = action === 'Interview Scheduled' ? 'Interview Link' : 'Feedback / Reason';
    const inputType = action === 'Interview Scheduled' ? 'url' : 'textarea';
    const title = action.includes('Reject') ? `Reject Application` : `Update Status: ${action}`;

    return (
        <Modal title={title} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <p>You are updating the application for <strong>{application.studentName}</strong> for the <strong>{internship?.title}</strong> role.</p>
                {requiresInput && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">{inputLabel}</label>
                        {inputType === 'textarea' ? (
                            <textarea name="feedback" required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" rows="3"></textarea>
                        ) : (
                            <input name="interviewLink" type="url" required placeholder="https://..." className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                        )}
                    </div>
                )}
                 <div className="flex justify-end gap-2 pt-4">
                    <button type="button" onClick={onClose} className="bg-gray-200 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                    <button type="submit" className="bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700">Confirm Update</button>
                </div>
            </form>
        </Modal>
    );
}

function GeminiResponseModal({ title, content, onClose }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Modal title={title} onClose={onClose}>
            {content ? (
                <div className="space-y-4">
                    <textarea
                        readOnly
                        value={content}
                        className="w-full h-64 p-2 border rounded bg-gray-50 whitespace-pre-wrap"
                    />
                    <div className="flex justify-end">
                        <button onClick={handleCopy} className="bg-gray-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-gray-700 flex items-center gap-2">
                            <CopyIcon /> {copied ? 'Copied!' : 'Copy to Clipboard'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-48">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                    <p className="mt-4 text-gray-600">Generating AI response...</p>
                </div>
            )}
        </Modal>
    );
}

function CertificateModal({ application, internship, student, onClose }) {
    return (
        <Modal title="Certificate of Completion" onClose={onClose} size="2xl">
            <div className="bg-white p-8 border-4 border-indigo-200">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-gray-800">Certificate of Internship</h1>
                    <p className="mt-4 text-lg text-gray-600">This is to certify that</p>
                    <h2 className="text-3xl font-semibold text-indigo-600 my-4">{student.name}</h2>
                    <p className="text-lg text-gray-600">has successfully completed the</p>
                    <h3 className="text-2xl font-medium text-gray-700 mt-2">{internship.title}</h3>
                    <p className="mt-1 text-lg text-gray-600">at</p>
                    <h3 className="text-2xl font-medium text-gray-700 mt-2">{internship.companyName}</h3>
                </div>
                <div className="mt-10 flex justify-between items-end">
                    <div>
                        <p className="text-sm text-gray-500 border-t pt-1">Company Supervisor</p>
                    </div>
                     <div className="text-center">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://example.com" alt="QR Code" />
                        <p className="text-xs text-gray-500">Verifiable QR Code</p>
                     </div>
                    <div>
                         <p className="text-sm text-gray-500 border-t pt-1">Placement Officer</p>
                    </div>
                </div>
            </div>
             <div className="flex justify-end mt-4 p-2">
                <button onClick={onClose} className="bg-indigo-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-indigo-700">
                    Close
                </button>
            </div>
        </Modal>
    );
}

function ResumeViewerModal({ studentDetails, onClose }) {
    // In a real app, the resumeUrl would point to an actual PDF file.
    // For this prototype, we'll embed a sample PDF to demonstrate the functionality.
    const samplePdfUrl = `https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf`;

    return (
        <Modal title={`Resume: ${studentDetails.resumeFileName}`} onClose={onClose} size="4xl">
            <div className="w-full h-[80vh]">
                <iframe 
                    src={samplePdfUrl} 
                    title="Resume Viewer"
                    className="w-full h-full border-0"
                >
                </iframe>
            </div>
        </Modal>
    );
}