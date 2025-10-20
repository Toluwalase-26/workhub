const jobList = document.getElementById("jobs");
const searchBar = document.getElementById("searchBar");
const FANTASTIC_JOBS_API_KEY = "b6372227c8msh0b931841725ff0ap186611jsnb0baec170333";
const FANTASTIC_JOBS_ENDPOINT = "https://fantastic-jobs-fantastic-jobs-default.p.rapidapi.com/v1/jobs/getJobs7Days";
const RAPIDAPI_HOST = "fantastic-jobs-fantastic-jobs-default.p.rapidapi.com";
let masterJobList = [];
let jobsForDisplay = [];
let jobsToShow = 10; 
async function fetchAllJobs() {
    if (masterJobList.length > 0) return;
    const [remotiveJobs, fantasticJobs] = await Promise.all([
        loadRemotiveJobs(""),
        loadFantasticJobs("")
    ]);
    masterJobList = [...remotiveJobs, ...fantasticJobs];
}
async function loadRemotiveJobs(query = "") {
    let url = "https://remotive.com/api/remote-jobs";
    if (query) url += `?search=${encodeURIComponent(query)}`;

    try {
        let res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status} from Remotive`);
        let data = await res.json();
        return data.jobs.map(job => ({
            title: job.title,
            company: job.company_name,
            location: job.candidate_required_location,
            salary: job.salary || "Not specified",
            link: job.url,
            source: "Remotive"
        }));
    } catch (error) {
        console.error("ERROR FETCHING REMOTIVE JOBS:", error);
        return [];
    }
}
async function loadFantasticJobs(query = "") {
    let url = `${FANTASTIC_JOBS_ENDPOINT}?title_filter=${encodeURIComponent(query)}&limit=100`;

    try {
        let res = await fetch(url, {
            method: 'GET',
            headers: {
                "X-RapidAPI-Key": FANTASTIC_JOBS_API_KEY.trim(), 
                "X-RapidAPI-Host": RAPIDAPI_HOST
            }
        });

        if (!res.ok) {
            if (res.status === 401) console.error("Fantastic.jobs Error: Check your API Key.");
            throw new Error(`HTTP error! Status: ${res.status} from Fantastic.jobs`);
        }

        let data = await res.json();
        return data.map(job => ({
            title: job.title,
            company: job.organization,
            location: job.locations_derived ? job.locations_derived.join(', ') : 'Remote/Global',
            salary: job.salary_raw ? "Salary Provided" : "Not specified (Fantastic.jobs)",
            link: job.url,
            source: "Fantastic.jobs"
        }));
    } catch (error) {
        console.error("ERROR FETCHING FANTASTIC JOBS:", error);
        return [];
    }
}

/**
 * Filters the master job list based on the user's search query,
 * sorts the results alphabetically, and then triggers a render.
 * @param {string} query - The search text from the user.
 */
function processAndDisplayJobs(query = "") {
    let filteredJobs = [];

    if (query) {
        const lowerCaseQuery = query.toLowerCase();
        // NEW: Filter logic changed to "startsWith" for an instant search feel.
        filteredJobs = masterJobList.filter(job =>
            job.title.toLowerCase().startsWith(lowerCaseQuery)
        );
    } else {
        // If the search bar is empty, show all jobs.
        filteredJobs = [...masterJobList];
    }

    // NEW: Sort the results alphabetically by title.
    filteredJobs.sort((a, b) => a.title.localeCompare(b.title));

    jobsForDisplay = filteredJobs;
    jobsToShow = 10; 
    renderJobs();
}
function renderJobs() {
    if (!jobList) return;
    const currentJobs = jobsForDisplay.slice(0, jobsToShow);

    jobList.innerHTML = "";
    if (currentJobs.length === 0) {
        jobList.innerHTML = `<p class="no-results">No jobs found matching your search. Try a different query!</p>`;
        return;
    }
    const jobsHtml = currentJobs.map(job => {
        return `
      <div class="job-card">
        <div class="job-info">
          <h3>${job.title}</h3>
          <p class="company-name">${job.company} <span class="job-source">(${job.source})</span></p>
          <p class="location-salary">
            <span class="location">${job.location || 'Remote'}</span> |
            <span class="salary">${job.salary}</span>
          </p>
        </div>
        <a href="${job.link}" class="apply-btn">Apply Now</a>
      </div>
    `;
    }).join('');

    jobList.innerHTML = jobsHtml;

    if (jobsForDisplay.length > jobsToShow) {
        jobList.innerHTML += `<button id="loadMoreBtn" class="load-more-btn">Load More Jobs (${jobsForDisplay.length - jobsToShow} remaining)</button>`;
        document.getElementById('loadMoreBtn').addEventListener('click', handleLoadMore);
    }
}

function handleLoadMore() {
    jobsToShow += 10;
    renderJobs();
}
async function initializeApp() {
    if (!jobList) return;

    jobList.innerHTML = `<p>Loading and sorting all jobs...</p>`;
    await fetchAllJobs();
    processAndDisplayJobs("");
    let searchTimeout;
    if (searchBar) {
        searchBar.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                processAndDisplayJobs(searchBar.value.trim());
            }, 300);
        });
    }
}
document.addEventListener("DOMContentLoaded", initializeApp);

