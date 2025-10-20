// company.js

const COMPANY_NAME = "WorkHub"; 
const jobContainer = document.getElementById("companyJobs");

const mockJobs = [
    { 
        id: 'wh001', // <--- ADDED UNIQUE ID
        title: "Senior Frontend Developer", 
        salary: "₦400,000 - ₦550,000 / month", 
        location: "Remote",
        // ADDED DESCRIPTION
        description: "We are looking for a senior developer skilled in React/Vue/Angular to lead feature development and maintain UI standards across all our platforms. Requires 5+ years of professional experience."
    },
    { 
        id: 'wh002', // <--- ADDED UNIQUE ID
        title: "Junior Data Analyst", 
        salary: "₦250,000 - ₦350,000 / month", 
        location: "Lagos, Nigeria",
        // ADDED DESCRIPTION
        description: "Analyze user data and market trends to provide actionable insights to the product and marketing teams. Proficiency in SQL and Excel required. This is an entry-level role perfect for recent graduates."
    },
    { 
        id: 'wh003', // <--- ADDED UNIQUE ID
        title: "Cloud DevOps Engineer (Mid-Level)", 
        salary: "₦500,000 - ₦650,000 / month", 
        location: "Remote",
        // ADDED DESCRIPTION
        description: "Manage and scale our cloud infrastructure (AWS/Azure). Responsibilities include CI/CD pipeline maintenance, monitoring, and security hardening. Must have experience with Terraform or CloudFormation."
    },
];

function loadCompanyJobs() {
    if (!jobContainer) return;

    if (mockJobs.length === 0) {
        jobContainer.innerHTML = `<p>No open positions at ${COMPANY_NAME} currently. Check back soon!</p>`;
        return;
    }
    jobContainer.innerHTML = mockJobs.map(job => {
        return `
            <div class="job-card">
              <h3>${job.title}</h3>
              <p class="location-salary">
                 <span class="location">${job.location}</span> | 
                 <span class="salary">${job.salary}</span>
              </p>
              <a href="jdetails.html?id=${job.id}" class="apply-btn">View Details</a> 
            </div>
        `;
    }).join('');
}
document.addEventListener("DOMContentLoaded", loadCompanyJobs);