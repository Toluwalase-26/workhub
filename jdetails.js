

function loadJobDetails() {
    const applyLinkEl = document.getElementById('applyLink');

    if (!jobId) {
        if (applyLinkEl) applyLinkEl.style.display = 'none'; 
        return;
    }
    const job = allWorkHubJobs.find(j => j.id === jobId);

    if (job) {
        if (applyLinkEl) {
            const encodedTitle = encodeURIComponent(job.title);
            
            applyLinkEl.href = `apply.html?id=${job.id}&title=${encodedTitle}`;
        }
    } else {
        if (applyLinkEl) applyLinkEl.style.display = 'none';
    }
}

document.addEventListener("DOMContentLoaded", loadJobDetails);
const allWorkHubJobs = [
    { 
        id: 'wh001', 
        title: "Senior Frontend Developer", 
        salary: "₦400,000 - ₦550,000 / month", 
        location: "Remote",
        company: "WorkHub", 
        description: "We are looking for a senior developer skilled in React/Vue/Angular to lead feature development and maintain UI standards across all our platforms. Requires 5+ years of professional experience."
    },
    { 
        id: 'wh002',
        title: "Junior Data Analyst", 
        salary: "₦250,000 - ₦350,000 / month", 
        location: "Lagos, Nigeria",
        company: "WorkHub",
        description: "Analyze user data and market trends to provide actionable insights to the product and marketing teams. Proficiency in SQL and Excel required. This is an entry-level role perfect for recent graduates."
    },
    { 
        id: 'wh003',
        title: "Cloud DevOps Engineer (Mid-Level)", 
        salary: "₦500,000 - ₦650,000 / month", 
        location: "Remote",
        company: "WorkHub",
        description: "Manage and scale our cloud infrastructure (AWS/Azure). Responsibilities include CI/CD pipeline maintenance, monitoring, and security hardening. Must have experience with Terraform or CloudFormation."
    },
];

function loadJobDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const jobId = urlParams.get('id');
    const titleEl = document.getElementById('jobTitle');
    const companyEl = document.getElementById('jobCompany');
    const locationEl = document.getElementById('jobLocation');
    const salaryEl = document.getElementById('jobSalary');
    const descriptionEl = document.getElementById('jobDescription');
    const applyLinkEl = document.getElementById('applyLink'); // Get the Apply link

    // --- Helper function to clear all fields ---
    function clearDetails() {
        companyEl.textContent = '';
        locationEl.textContent = '';
        salaryEl.textContent = '';
        // Hide the Apply button on error
        if (applyLinkEl) applyLinkEl.style.display = 'none'; 
    }
    // ------------------------------------------

    if (!jobId) {
        titleEl.textContent = 'Error: No Job Selected';
        descriptionEl.textContent = 'Please return to the "Find Jobs" page and select a job to view details.';
        clearDetails(); // Clear other placeholders
        return;
    }
    
    const job = allWorkHubJobs.find(j => j.id === jobId);

    if (job) {
        titleEl.textContent = job.title;
        companyEl.textContent = job.company;
        locationEl.textContent = job.location;
        salaryEl.textContent = job.salary;
        descriptionEl.textContent = job.description;

        // Ensure the Apply button is visible and correctly linked
        if (applyLinkEl) {
            applyLinkEl.style.display = 'inline-block';
            const encodedTitle = encodeURIComponent(job.title);
            applyLinkEl.href = `apply.html?id=${job.id}&title=${encodedTitle}`;
        }
        
    } else {
        // Job Not Found Error
        titleEl.textContent = 'Job Not Found';
        descriptionEl.textContent = `The job with ID '${jobId}' could not be loaded. It may have been removed.`;
        clearDetails(); // Clear other placeholders
    }
}

document.addEventListener("DOMContentLoaded", loadJobDetails);