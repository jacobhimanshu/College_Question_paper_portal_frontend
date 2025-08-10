import React, { useEffect, useState } from "react";
import axios from "axios";

const PaperList = () => {
  const [papers, setPapers] = useState([]);

  useEffect(() => {
    const fetchPapers = async () => {
      try {
        const response = await axios.get("/api/paper/all");
        console.log("questiom",response.data.papers)
        setPapers(response.data.papers);
      } catch (error) {
        console.error("Error fetching papers:", error);
      }
    };

    fetchPapers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Uploaded Question Papers</h1>
      {papers.length === 0 ? (
        <p className="text-gray-500">No papers uploaded yet.</p>
      ) : (
        <div className="grid gap-4">
          {papers.map((paper) => (
            <div
              key={paper._id}
              className="border rounded-lg p-4 shadow-md bg-white"
            >
              <p>
                <span className="font-semibold">Branch:</span> {paper.branch}
              </p>
              <p>
                <span className="font-semibold">Semester:</span> {paper.semester}
              </p>
              <p>
                <span className="font-semibold">Subject:</span> {paper.subject}
              </p>
              <p>
                <span className="font-semibold">Year:</span> {paper.year}
              </p>
            <a
  href={paper.paperfile}
  target="_blank" // opens in new tab
  rel="noopener noreferrer"
  className="text-blue-600 underline mt-2 inline-block"
>
  View PDF
</a>
<a
  href={paper.paperfile}
  download // triggers download
  className="text-green-600 underline mt-2 ml-4 inline-block"
>
  Download PDF
</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PaperList;
