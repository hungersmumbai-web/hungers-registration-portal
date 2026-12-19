import RegistrationForm from "@/components/RegistrationForm";

const allowed = ["employer", "candidate", "artist", "guest"] as const;
type Role = typeof allowed[number];

export default async function RegisterPage({ params }: { params: Promise<{ role: string }> }) {
  const { role: rawRole } = await params;
  const role = rawRole.toLowerCase();
  if (!allowed.includes(role as Role)) return <main className="formShell"><h1>Registration type not found</h1><a href="/">Return home</a></main>;
  return <main className="formShell"><a className="back" href="/">← HUNGERS</a><RegistrationForm role={role as Role}/></main>;
}