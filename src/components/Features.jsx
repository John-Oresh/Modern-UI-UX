import SyntaxHighlighter from "react-syntax-highlighter";
import { nightOwl as nightOwlBlack } from "react-syntax-highlighter/dist/esm/styles/hljs";

const features = [
  {
    title: "AI-Powered Code Completion",
    description: "Leverage advanced AI algorithms to receive context-aware code suggestions that adapt to your coding style, helping you write code faster and with fewer errors.",
    codeSnippet: `function handleSubmit(event) {
    // AI suggests the following code
      const data = await fetch('/api/submit');
      // Auto-completed by AI
    `,
    imagePosition: "left",
  },
  {
    title: "Automated Testing",
    description: "Automatically generate and run unit tests for your code, ensuring higher code quality and reducing the time spent on manual testing.",
    codeSnippet: `describe ("User Authentication", () => {
      // AI generates test cases
      it("should login successfully", async () => {
        const response = await login('user', 'password');
        expect(response.status).toBe(200); 
        // Test Implementation
      });
    `,
    imagePosition: "right",
  },
  {
    title: "Smart Debugging",
    description: "Identify and fix bugs quickly with intelligent debugging tools that analyze your code and suggest potential solutions.",
    codeSnippet: `// AI suggests the following fix
      const result = await processData(input);
      if (!result) {
        throw new Error('Processing failed');
      }
      // Fixed: Added await keyword
    `,
    imagePosition: "left",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-5xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">Your Complete Development</span>
            <br />
            <span className="bg-gradient-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">Workflow</span>
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-20 lg:space-y-32">
          {features.map((feature, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-8 ${feature.imagePosition === "right" ? "lg:flex-row-reverse lg:space-x-reverse" : ""}`}>
              {/* Code Section */}
              <div className="flex-1 w-full">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-purple-500/20 rounded-xl sm:rounded-2xl transition-all duration-500" />
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl sm:rounded-2xl p-4 overflow-hidden group-hover:border-1 group-hover:border-blue-600/50 transition-all duration-300">
                    {/* Ide Interface */}
                    <div className="bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm">
                      <div className="flex items-center space-x-1 sm:space-x-2 mb-3 sm:mb-4">
                        <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500" />
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                        </div>
                        <span className="text-gray-400 ml-2 sm:ml-4 text-xs sm:text-sm">{feature.title}</span>
                      </div>
                      <div>
                        <SyntaxHighlighter
                          language="javascript"
                          style={nightOwlBlack}
                          customStyle={{
                            margin: 0,
                            backgroundColor: "transparent",
                            borderRadius: "6px",
                            fontSize: "0.75rem",
                            lineHeight: "1.4",
                            height: "100%",
                          }}
                          wrapLines={true}
                        >
                          {feature.codeSnippet}
                        </SyntaxHighlighter>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Text Section */}
              <div className="flex-1 w-full">
                <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                  <h3 className="text-4xl sm:text-3xl font-bold mb-4 sm:mb-6 text-white">{feature.title}</h3>
                  <p className="text-gray-300 text-base text-xl">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}