import React from "react";
import Leftcontent from "./leftcontent";
import Rightcontent from "./rightcontent";

const Page1content = () => {
  return (
    <div className="px-20 py-10 flex items-center h-[90vh] gap-10">
      <Leftcontent />
      <Rightcontent />
    </div>
  );
};

export default Page1content;
