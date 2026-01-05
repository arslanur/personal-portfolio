import { Section } from "../layout/Section";
import { Button } from "../ui/Button";
import { Mail, Github, Linkedin, FileText } from "lucide-react";
import Link from "next/link";

export function Contact() {
    return (
        <Section id="contact" className="bg-slate-900/50">
            <div className="mx-auto max-w-2xl text-center space-y-6">
                <h2 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">Get In Touch</h2>
                <p className="text-slate-400">
                    I&apos;m always open to discussing new opportunities, interesting projects, or just chatting about backend engineering and cloud infrastructure.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <Link href="mailto:arslanur.rehman03@gmail.com">
                        <Button size="lg" className="w-full sm:w-auto gap-2">
                            <Mail className="h-5 w-5" />
                            arslanur.rehman03@gmail.com
                        </Button>
                    </Link>
                    <div className="flex gap-4">
                        <Link href="https://www.linkedin.com/in/arslanur/" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                                <Linkedin className="h-5 w-5" />
                                LinkedIn
                            </Button>
                        </Link>
                        <Link href="https://github.com/arslanur" target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2">
                                <Github className="h-5 w-5" />
                                GitHub
                            </Button>
                        </Link>
                    </div>
                </div>
                <div className="pt-8 opacity-0">
                    {/* Placeholder for optional resume download if needed in future */}
                    <Button variant="ghost" className="gap-2">
                        <FileText className="h-4 w-4" />
                        Download Resume
                    </Button>
                </div>
            </div>
        </Section>
    );
}
