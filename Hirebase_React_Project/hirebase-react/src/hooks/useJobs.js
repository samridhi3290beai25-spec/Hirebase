// CUSTOM HOOK - loads the jobs using a Promise and tells the page what is happening.
// It returns three things: the jobs, whether it is still loading, and any error.
import { useState, useEffect } from "react";
import { fetchJobs } from "../services/api";

export default function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // fetchJobs() returns a Promise -> .then runs on success, .catch on failure
    fetchJobs()
      .then((data) => setJobs(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []); // [] = run only once, when the page first opens

  // setJobs is also returned so a page can add/replace jobs locally
  return { jobs, setJobs, loading, error };
}
