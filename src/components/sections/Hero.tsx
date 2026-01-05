import Link from "next/link";
import { Button } from "../ui/Button";
import { Section } from "../layout/Section";

export function Hero() {
    return (
        <Section className="flex min-h-[calc(100vh-4rem)] flex-col justify-center">
            <div className="space-y-6">
                <div className="space-y-2">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-slate-50">
                        Software Engineer
                        <span className="block text-slate-400 text-2xl sm:text-3xl md:text-4xl mt-2 font-semibold">
                            Backend, Cloud & DevOps
                        </span>
                    </h1>
                </div>
                <p className="max-w-[700px] text-slate-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Specializing in scalable backend engineering, cloud infrastructure, and DevOps automation.
                    Experienced in building production-grade systems with Python, real-time data processing tools, and secure cloud environments.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                    <Link href="#projects">
                        <Button size="lg" className="w-full sm:w-auto">
                            View Projects
                        </Button>
                    </Link>
                    <Link href="#contact">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto">
                            Contact Me
                        </Button>
                    </Link>
                </div>
            </div>
        </Section>
    );
}
