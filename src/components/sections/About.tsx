import { Section } from "../layout/Section";
import { Card, CardContent } from "../ui/Card";

export function About() {
    return (
        <Section id="about" className="bg-slate-900/50">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">About Me</h2>
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="space-y-4 text-slate-400">
                        <p>
                            I am a Software Engineer with a focus on reliability, maintainability, and production readiness.
                            Currently, as an Associate System Engineer at American Chase LLC, I architect and maintain Python backend services,
                            handle data migration and real-time processing using Kafka and Apache Flink, and manage CI/CD pipelines with Harness and Bitbucket.
                        </p>
                        <p>
                            Previously at Growwstacks Automation, I built backend automation services, orchestrated PostgreSQL pipelines,
                            and implemented RAG workflows. I have strong hands-on experience in isolating environments, debugging production issues,
                            and taking end-to-end ownership in Agile teams.
                        </p>
                    </div>
                    <Card className="bg-slate-950 border-slate-800">
                        <CardContent className="pt-6 space-y-4">
                            <div>
                                <h3 className="font-semibold text-slate-200">Current Role</h3>
                                <p className="text-sm text-slate-400">Associate System Engineer @ American Chase LLC</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-200">Focus Areas</h3>
                                <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
                                    <li>Python Backend Services</li>
                                    <li>Cloud Infrastructure (AWS/Azure)</li>
                                    <li>Real-time Data Processing</li>
                                    <li>DevOps Automation</li>
                                </ul>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </Section>
    );
}
