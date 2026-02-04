export const codeExample = {
    "App.jsx": `
        import { useState, useEffect } from "react";
        import { CodeFlow } from "@codeflow/ai";
        
        function App() {
            const [code, setCode] = useState("");
            const [output, setOutput] = useState("");

            useEffect(() => {
                const fetchCode = async () => {
                    const response = await fetch("/api/code");
                    const data = await response.json();
                    setCode(data.code);
                };

                fetchCode();
            }, []);

            return (
                <div className="App">
                    <CodeFlow code={code} output={output} />
                </div>
            );
        }
    `,

    "Hero.jsx": `
        import { ChevronDown } from "lucide-react";
        import { useEffect } from "react";

        export default function Hero() {
            useEffect(() => {
                const timer = setTimeout(() => {
                function handleMouseMove(e) {
                    console.log("Mouse X:", e.clientX);
                    console.log("Mouse Y:", e.clientY);
                }

                window.addEventListener("mousemove", handleMouseMove);

                return () => window.removeEventListener("mousemove", handleMouseMove);
                }, 100);

                return () => clearTimeout(timer);
            }, []);

            return (
                <div className="flex justify-center items-center h-screen">
                <ChevronDown size={40} />
                </div>
            );
        }
    `,

    "Navbar.jsx": `
        import { Menu, X } from "lucide-react";
        import { useState } from "react";

        export default function Navbar() {
            const [open, setOpen] = useState(false);

            return (
                <nav className="flex items-center justify-between p-4 shadow-md">
                <h1 className="text-xl font-bold">MyApp</h1>

                <div className="hidden md:flex gap-6">
                    <a href="#">Features</a>
                    <a href="#">Pricing</a>
                    <a href="#">Testimonials</a>
                </div>

                <button className="md:hidden" onClick={() => setOpen(!open)}>
                    {open ? <X /> : <Menu />}
                </button>

                {open && (
                    <div className="absolute top-16 left-0 w-full bg-white flex flex-col items-center gap-4 py-4 shadow-lg md:hidden">
                    <a href="#">Features</a>
                    <a href="#">Pricing</a>
                    <a href="#">Testimonials</a>
                    </div>
                )}
                </nav>
            );
        }
    `
};

export const floatingCards ={
    "App.jsx": {
        bgColor: "bg-blue-500/20",
        iconColor: "text-blue-400",
        textColor: "text-blue-200",
        contentColor: "text-blue-300",
        icon: "AI",
        title: "Smart Completion",
        description: "Get intelligent code completions powered by AI to boost your productivity. ",
        content: "AI-powered code suggestions in real-time."
    },
    "Hero.jsx": {
        bgColor: "bg-purple-500/20",
        iconColor: "text-purple-400",
        textColor: "text-purple-200",
        contentColor: "text-purple-300",
        icon: "🖱️",
        title: "Interactive Mouse Tracking",
        description: "Experience dynamic mouse tracking with real-time visual feedback. ",
        content: "Real-time mouse position tracking and visual effects."
    },
    "Navbar.jsx": {
        bgColor: "bg-emerald-500/20",
        iconColor: "text-emerald-400",
        textColor: "text-emerald-200",
        contentColor: "text-emerald-300",
        icon: "�",
        title: "Responsive Navigation",
        description: "Adaptable navigation bar that works seamlessly across all devices. ",
        content: "Mobile-friendly navigation with collapsible menu."
    }
};