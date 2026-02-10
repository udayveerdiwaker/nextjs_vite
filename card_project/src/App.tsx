import React from "react";
import Card from "./components/card";
const App = () => {
  const jobOpenings = [
    {
      brandLogo: "/logos/google.png",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "/logos/amazon.png",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$60/hour",
      location: "Hyderabad, India",
    },
    {
      brandLogo: "/logos/meta.png",
      companyName: "Meta (Facebook)",
      datePosted: "10 days ago",
      post: "React Developer",
      tag1: "Part Time",
      tag2: "Junior Level",
      pay: "$40/hour",
      location: "Remote, India",
    },
    {
      brandLogo: "/logos/apple.png",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$70/hour",
      location: "Mumbai, India",
    },
    {
      brandLogo: "/logos/netflix.png",
      companyName: "Netflix",
      datePosted: "1 week ago",
      post: "UI/UX Engineer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: "$65/hour",
      location: "Remote",
    },
    {
      brandLogo: "/logos/microsoft.png",
      companyName: "Microsoft",
      datePosted: "4 days ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hour",
      location: "Noida, India",
    },
    {
      brandLogo: "/logos/tesla.png",
      companyName: "Tesla",
      datePosted: "6 weeks ago",
      post: "Automation Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$75/hour",
      location: "Pune, India",
    },
    {
      brandLogo: "/logos/ibm.png",
      companyName: "IBM",
      datePosted: "10 weeks ago",
      post: "Cloud Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$55/hour",
      location: "Bangalore, India",
    },
    {
      brandLogo: "/logos/oracle.png",
      companyName: "Oracle",
      datePosted: "8 days ago",
      post: "Database Administrator",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$68/hour",
      location: "Chennai, India",
    },
    {
      brandLogo: "/logos/nvidia.png",
      companyName: "NVIDIA",
      datePosted: "12 days ago",
      post: "AI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$90/hour",
      location: "Bangalore, India",
    },
  ];

  // export default jobOpenings;

  return (
    <main>
      <div className="parent">
        {jobOpenings.map((job, kye) => {
          return (
            <Card
              key={kye}
              company={job.companyName}
              logo={job.brandLogo}
              date={job.datePosted}
              post={job.post}
              tag1={job.tag1}
              tag2={job.tag2}
              pay={job.pay}
            />
          );
        })}
      </div>
    </main>
  );
};

export default App;
