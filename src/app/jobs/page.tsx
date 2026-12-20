import Link from "next/link";
import { JOBS } from "@/lib/jobs";

export default function Jobs() {
  return (
    <div>
      <h1>Jobs</h1>
      <ul className="list-none p-0 flex items-center *:flex-col">
        {JOBS.map((job) => (
          <Link key={job.id} href={`/jobs/${job.id}`}>
            <li className="border p-4 mb-4 rounded hover:bg-gray-600 cursor-pointer">
              <h2>{job.title}</h2>
              <p>{job.description}</p>
              <p>{job.company}</p>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
}
