import Link from "next/link";
import { notFound } from "next/navigation";
import { JOBS } from "@/lib/jobs";

export default async function JobDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === Number(id));

  if (!job) notFound();

  return (
    <div className="p-4">
      <Link href="/jobs" className="underline">
        Back to jobs
      </Link>
      <h1 className="text-2xl font-bold mt-4">{job.title}</h1>
      <p>
        {job.company} - {job.location}
      </p>
      <p>
        {job.type} | {job.salary}
      </p>
      <p className="mt-2">{job.description}</p>
      <ul className="flex gap-2 mt-4">
        {job.tags.map((tag) => (
          <li key={tag} className="border rounded px-2 py-1 text-sm">
            {tag}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm">Posted on {job.date}</p>
    </div>
  );
}
