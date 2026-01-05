import { Section } from "../layout/Section";
import { Badge } from "../ui/Badge";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "../ui/Card";
import { Button } from "../ui/Button";
import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";

export function Projects() {
    return (
        <Section id="projects" className="bg-slate-900/50">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">Featured Projects</h2>
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Project 1: Qtrac */}
                    <Card className="flex flex-col border-slate-800 bg-slate-950/50">
                        <CardHeader className="space-y-4">
                            <div className="space-y-2">
                                <CardTitle className="text-2xl text-slate-100">Qtrac</CardTitle>
                                <CardDescription className="text-base text-slate-400">
                                    Cloud Infrastructure & AI Data Processing Platform
                                </CardDescription>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {["Terraform", "GitHub Actions", "Python", "Docker", "PostgreSQL", "pgvector"].map((t) => (
                                    <Badge key={t} variant="secondary" className="bg-slate-800/50 text-slate-300 border-slate-700">
                                        {t}
                                    </Badge>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4 text-slate-400">
                            <p>
                                Architected and deployed a secure document ingestion system processing over 100,000+ documents.
                                Designed a multi-environment infrastructure (dev/test/prod) using Terraform for consistent provisioning.
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                                <li>Automated CI/CD pipelines with GitHub Actions.</li>
                                <li>Implemented semantic search using PostgreSQL + pgvector.</li>
                                <li>Ensured high reliability, security, and observability at scale.</li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pt-4">
                            <Button variant="outline" className="w-full sm:w-auto gap-2" disabled>
                                <ExternalLink className="h-4 w-4" />
                                Private Project
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Project 2: ChatVista */}
                    <Card className="flex flex-col border-slate-800 bg-slate-950/50">
                        <CardHeader className="space-y-4">
                            <div className="space-y-2">
                                <CardTitle className="text-2xl text-slate-100">ChatVista</CardTitle>
                                <CardDescription className="text-base text-slate-400">
                                    AI-Powered Chat Application
                                </CardDescription>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {["React", "TypeScript", "Docker", "CI/CD", "AI Orchestration"].map((t) => (
                                    <Badge key={t} variant="secondary" className="bg-slate-800/50 text-slate-300 border-slate-700">
                                        {t}
                                    </Badge>
                                ))}
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4 text-slate-400">
                            <p>
                                Built a full-stack AI chat application with a robust React + TypeScript frontend and containerized backend orchestration for AI workflows.
                            </p>
                            <ul className="list-disc list-inside space-y-1 text-sm">
                                <li>Implemented Dockerized deployment for consistency across environments.</li>
                                <li>Focused on error handling and scalable deployment patterns.</li>
                                <li>Engineered for real-world usability and reliability.</li>
                            </ul>
                        </CardContent>
                        <CardFooter className="pt-4 flex gap-4">
                            <Link href="https://github.com/arslanur" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                <Button variant="outline" className="w-full gap-2">
                                    <Github className="h-4 w-4" />
                                    View Code
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </Section>
    );
}
