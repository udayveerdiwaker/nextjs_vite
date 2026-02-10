import React from "react";

const Card = () => {
  return (
    <div className="card">
      <div>
        <div className="top">
          <img
            src="data:image/png;base64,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"
            alt=""
          />
          <button>
            Save <i data-lucide="bookmark"></i>{" "}
          </button>
        </div>
        <div className="center">
          <h3>
            Amazon <span>4 days ago</span>
          </h3>
          <h2>Senior Ui/Ux Designer</h2>
          <div className="tag">
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div>
          <h3>$120/hr</h3>
          <p>Mumbai, India</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
