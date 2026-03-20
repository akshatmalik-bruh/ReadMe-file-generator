import { useEffect, useRef, useState } from "react";

type Step = {
    title: string;
    description: string;
};

const leftSteps: Step[] = [
    {
        title: "AI Analyzes Your Codebase",
        description:
            "Our AI reads your file structure, tech stack, and dependencies to intelligently generate a professional README with features, setup instructions, and more.",
    },

    {
        title: "Copy or Download",
        description:
            "Once you're happy, copy the raw Markdown to your clipboard or download it as a .md file — ready to drop into your repository.",
    }
];

const rightSteps: Step[] = [
    {
        title: "Paste Your GitHub URL",
        description:
            "Simply paste the link to any public GitHub repository. Our system instantly fetches the repo structure, dependencies, and metadata to understand your project.",
    }
    ,
    {
        title: "Edit & Polish Your README",
        description:
            "The generated README loads in a live Markdown editor. Tweak the content, rearrange sections, or add your own touches — it's fully editable before you save.",
    }

];

export default function BuildProcess() {
    const segmentRefs = useRef<HTMLDivElement[]>([]);
    const [progress, setProgress] = useState<number[]>([0, 0, 0]);

    useEffect(() => {
        const handleScroll = () => {
            const updated = segmentRefs.current.map((el) => {
                if (!el) return 0;

                const rect = el.getBoundingClientRect();
                const windowHeight = window.innerHeight;

                const start = windowHeight * 0.6;
                const end = windowHeight * 0.2;

                let percent = (start - rect.top) / (start - end);
                percent = Math.min(Math.max(percent, 0), 1);

                return percent;
            });

            setProgress(updated);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section id="process" className="flex flex-col items-center ">


            <h3 className="text-3xl md:text-4xl font-bold max-w-md text-center mt-5 dark:text-gray-100">
                Four Simple Steps to a Perfect README
            </h3>

            <div className="flex flex-col md:flex-row mt-20 md:mt-32">
                <div>
                    {leftSteps.map((step, index) => (
                        <div key={index} className="max-w-lg h-60 md:mt-60">
                            <h3 className="text-xl underline font-domine dark:text-gray-200">{step.title}</h3>
                            <p className="mt-6 text-gray-500 dark:text-gray-400 text-sm/6">{step.description}</p>
                        </div>
                    ))}
                </div>

                <div className="hidden md:flex flex-col items-center">
                    <div className="size-4 bg-gray-800 dark:bg-gray-200" />

                    {[0, 1, 2].map((i) => (
                        <div key={i} className="flex flex-col items-center">
                            <div
                                ref={(el) => { if (el) segmentRefs.current[i] = el; }}
                                data-index={i}
                                className="relative w-0.5 mx-10 h-60 bg-gray-300 dark:bg-gray-700 overflow-hidden"
                            >
                                <div
                                    style={{ height: `${progress[i] * 100}%` }}
                                    className="absolute top-0 left-0 w-full bg-gray-800 dark:bg-gray-200"
                                />
                            </div>
                            <div className={`size-4 ${progress[i] > 0.95 ? "bg-gray-800 dark:bg-gray-200" : "bg-gray-300 dark:bg-gray-700"}`} />
                        </div>
                    ))}
                </div>

                <div>
                    {rightSteps.map((step, index) => (
                        <div key={index} className={`max-w-lg h-60 ${index === 0 ? "" : "md:mt-60"}`}>
                            <h3 className="text-xl underline font-domine dark:text-gray-200">{step.title}</h3>
                            <p className="mt-6 text-gray-500 dark:text-gray-400 text-sm/6">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}