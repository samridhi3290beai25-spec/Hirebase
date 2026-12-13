// SALARY ESTIMATOR - a small widget with local state.
// The result is calculated from two dropdowns, so we do not need to store it in state.
import { useState } from "react";

const ranges = {
  software: { junior: [60, 90], mid: [90, 130], senior: [130, 175], lead: [170, 220] },
  design: { junior: [50, 75], mid: [75, 110], senior: [110, 150], lead: [145, 190] },
  product: { junior: [65, 95], mid: [95, 135], senior: [135, 180], lead: [175, 225] },
  data: { junior: [65, 95], mid: [100, 140], senior: [140, 185], lead: [180, 230] },
};

function SalaryEstimator() {
  const [role, setRole] = useState("software");
  const [exp, setExp] = useState("mid");

  const [low, high] = ranges[role][exp];

  return (
    <div className="filters-card salary-estimator">
      <div className="filters-head"><h3>Salary Estimator</h3></div>
      <div className="field">
        <label htmlFor="calc-role">Role category</label>
        <select id="calc-role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="software">Software Engineering</option>
          <option value="design">Product &amp; UX Design</option>
          <option value="product">Product Management</option>
          <option value="data">Data &amp; AI</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="calc-exp">Experience level</label>
        <select id="calc-exp" value={exp} onChange={(e) => setExp(e.target.value)}>
          <option value="junior">Junior (1-3 yrs)</option>
          <option value="mid">Mid-level (3-5 yrs)</option>
          <option value="senior">Senior (5-8 yrs)</option>
          <option value="lead">Lead / Principal (8+ yrs)</option>
        </select>
      </div>
      <div className="estimate-box">
        <div className="estimate-label">Estimated Market Range</div>
        <div className="estimate-amount">${low}k – ${high}k</div>
      </div>
    </div>
  );
}

export default SalaryEstimator;
