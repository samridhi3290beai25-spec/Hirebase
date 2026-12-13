// ============================================================
// api.js  -  PROMISES
// There is no real server in this project, so these functions pretend to be one.
// Each function returns a Promise that finishes after a short delay,
// just like a real fetch() request would (syllabus: Promises, async/await, fetch API).
//
// A Promise is an object that says "I will give you the result later".
//   resolve(value) -> success      reject(error) -> failure
// The components use them in two ways:
//   1) .then().catch()    -> Home page (loading the job list)
//   2) async / await      -> Apply form (submitting an application)
// ============================================================
import { getJobs, addApplication } from "./storage";

// Promise #1 - load all jobs (takes 0.8 seconds)
export function fetchJobs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve(getJobs());
      } catch (err) {
        reject(new Error("Could not load jobs"));
      }
    }, 800);
  });
}

// Promise #2 - send an application (takes 1 second, rejects if the data is saved wrongly)
export function submitApplication(job, user, form) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = addApplication(job, user, form);
      if (result.success) resolve(result.application);
      else reject(new Error(result.error));
    }, 1000);
  });
}
