import { Section } from "../layout/Section";
import { Badge } from "../ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";

const skillsMap = {
    "Backend & APIs": [
        "Python", "Django", "FastAPI", "Django REST Framework",
        "REST API Design", "PostgreSQL Optimization"
    ],
    "Cloud & DevOps": [
        "AWS", "Microsoft Azure", "Terraform", "Docker",
        "GitHub Actions", "Harness", "CI/CD"
    ],
    "Data & Streaming": [
        "PostgreSQL", "pgvector", "Kafka", "Apache Flink",
        "Real-time Data"
    ],
    "AI & Automation": [
        "RAG", "Vector Embeddings", "Semantic Search",
        "Python Automation", "Secure Document Processing"
    ],
    "Frontend & Integration": [
        "React", "TypeScript", "Next.js", "JavaScript"
    ]
};

export function Skills() {
    return (
        <Section id="skills">
            <div className="space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">Technical Skills</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {Object.entries(skillsMap).map(([category, skills]) => (
                        <Card key={category} className="border-slate-800 bg-slate-950/50">
                            <CardHeader>
                                <CardTitle className="text-lg text-slate-200">{category}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill) => (
                                        <Badge key={skill} variant="secondary" className="bg-slate-800 text-slate-200 hover:bg-slate-700">
                                            {skill}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
