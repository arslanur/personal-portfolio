import { Section } from "../layout/Section";
import { CheckCircle2 } from "lucide-react";

const philosophies = [
    {
        title: "Reliability First",
        description: "I prioritize building systems that are robust, fault-tolerant, and production-ready from day one.",
    },
    {
        title: "Clean Abstractions",
        description: "I believe in writing code that is easy to read, maintain, and extend through thoughtful design patterns.",
    },
    {
        title: "Automation",
        description: "If a task is repetitive, I automate it. I leverage CI/CD and scripting to reduce toil and human error.",
    },
    {
        title: "Documentation",
        description: "Clear documentation and operational clarity are just as important as the code itself.",
    },
];

export function HowIWork() {
    return (
        <Section id="philosophy">
            <div className="space-y-8">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">How I Work</h2>
                    <p className="text-slate-400 max-w-2xl">
                        My engineering value system centers on reliability, maintainability, and operational excellence.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {philosophies.map((item) => (
                        <div key={item.title} className="flex gap-4 p-4 rounded-lg bg-slate-900/40 border border-slate-800/50">
                            <div className="flex-shrink-0 mt-1">
                                <CheckCircle2 className="h-6 w-6 text-slate-400" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-200">{item.title}</h3>
                                <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
