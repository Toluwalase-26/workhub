// const jobList = document.getElementById("jobList");
// const searchBar = document.getElementById("searchBar");
// const RAPIDAPI_KEY = "3c9891178fmsh129e7f092726c1cp18c3dfjsnf1293c3633d9";

// async function loadRemotiveJobs(query = "") {
//   let url = "https://remotive.io/api/remote-jobs";
//   if (query) url += `?search=${encodeURIComponent(query)}`;

//   let res = await fetch(url);
//   let data = await res.json();
//   return data.jobs.slice(0, 10).map(job => ({
//     title: job.title,
//     company: job.company_name,
//     location: job.candidate_required_location,
//     salary: job.salary || "Not specified",
//     link: job.url,
//     source: "Remotive"
//   }));
// }

// async function loadJSearchJobs(query = "developer") {
//   const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query)}&page=1&num_pages=1`;
//   const options = {
//     method: "GET",
//     headers: {
//       "X-RapidAPI-Key": RAPIDAPI_KEY,
//       "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
//     }
//   };

//   const res = await fetch(url, options);
//   const data = await res.json();
//   return data.data.slice(0, 10).map(job => ({
//     title: job.job_title,
//     company: job.employer_name,
//     location: job.job_city || job.job_country,
//     salary: job.job_salary_currency || "Not specified",
//     link: job.job_apply_link,
//     source: "JSearch"
//   }));
// }

// function renderJobs(jobs) {
//   jobList.innerHTML = "";
//   if (jobs.length === 0) {
//     jobList.innerHTML = `<p>No jobs found.</p>`;
//     return;
//   }

//   jobs.forEach(job => {
//     jobList.innerHTML += `
//       <div class="job-card">
//         <h4>${job.title}</h4>
//         <p class="company">${job.company} - ${job.location}</p>
//         <p class="salary">${job.salary}</p>
//         <a href="${job.link}" target="_blank" class="details-btn">View Details</a>
//         <small class="source">Source: ${job.source}</small>
//       </div>
//     `;
//   });
// }

// async function loadJobs(query = "") {
//   try {
//     const [remotiveJobs, jsearchJobs] = await Promise.all([
//       loadRemotiveJobs(query),
//       loadJSearchJobs(query || "developer")
//     ]);

//     renderJobs([...remotiveJobs, ...jsearchJobs]);
//   } catch (err) {
//     console.error(err);
//     jobList.innerHTML = `<p>⚠️ Error loading jobs: ${err.message}</p>`;
//   }
// }

// // Run
// document.addEventListener("DOMContentLoaded", () => loadJobs());
// searchBar.addEventListener("keyup", e => {
//   loadJobs(e.target.value.trim());
// });
const jobList = document.getElementById("jobList");
const searchBar = document.getElementById("searchBar");

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;


async function loadRemotiveJobs(query = "") {
  let url = "https://remotive.com/api/remote-jobs";
  if (query) url += `?search=${encodeURIComponent(query)}`;

  let res = await fetch(url);
  let data = await res.json();
  return data.jobs.slice(0, 10).map(job => ({
    title: job.title,
    company: job.company_name,
    location: job.candidate_required_location,
    salary: job.salary || "Not specified",
    link: job.url,
    source: "Remotive"
  }));
}
async function loadJSearchJobs(query = "developer") {
  const url = `https://jsearch.p.rapidapi.com/search?query=${encodeURIComponent(query)}&page=1&num_pages=1`;
  
  const options = {
    method: "GET",
    headers: {
      "X-RapidAPI-Key": RAPIDAPI_KEY,
      "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
    }
  };

  const res = await fetch(url, options);
  const data = await res.json();
  
  if (!data.data) return [];

  return data.data.slice(0, 10).map(job => ({
    title: job.job_title,
    company: job.employer_name,
    location: job.job_city || job.job_country || "Not specified",
    salary: job.job_salary_currency || "Not specified",
    link: job.job_apply_link,
    source: "JSearch"
  }));
}
function renderJobs(jobs) {
  jobList.innerHTML = "";
  if (jobs.length === 0) {
    jobList.innerHTML = `<p>No jobs found.</p>`;
    return;
  }

  jobs.forEach(job => {
    jobList.innerHTML += `
      <div class="job-card">
        <h4>${job.title}</h4>
        <p class="company">${job.company} - ${job.location}</p>
        <p class="salary">${job.salary}</p>
        <a href="${job.link}" target="_blank" class="details-btn">View Details</a>
        <small class="source">Source: ${job.source}</small>
      </div>
    `;
  });
}
async function loadJobs(query = "") {
  try {
    const [remotiveJobs, jsearchJobs] = await Promise.all([
      loadRemotiveJobs(query),
      loadJSearchJobs(query)
    ]);

    renderJobs([...remotiveJobs, ...jsearchJobs]);
  } catch (err) {
    console.error(err);
    jobList.innerHTML = `<p style="color:red">⚠️ Error loading jobs: ${err.message}</p>`;
  }
}
document.addEventListener("DOMContentLoaded", () => loadJobs());

searchBar.addEventListener("keyup", e => {
  loadJobs(e.target.value.trim());
});
async function loadJobs(query = "") {
  jobList.innerHTML = `<p>Loading jobs...</p>`;
  try {
    const [remotiveJobs, jsearchJobs] = await Promise.all([
      loadRemotiveJobs(query),
      loadJSearchJobs(query)
    ]);

    renderJobs([...remotiveJobs, ...jsearchJobs]);
  } catch (err) {
    console.error(err);
    jobList.innerHTML = `<p style="color:red">⚠️ Error loading jobs: ${err.message}</p>`;
  }
}
