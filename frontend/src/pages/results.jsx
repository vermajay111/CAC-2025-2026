import { useState, useEffect } from "react";
import { AppSidebar } from "../components/custom/navbar/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import * as LucideIcons from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useSelector } from "react-redux";

const dummyResults = [
  {
    id: 0,
    column: "Heart Attack Likelihood",
    detection_catogery: "Low",
    percent_confident: 90,
    doctor_reponse:
      "Since you are young and maintain healthy habits, your heart shows no major indicators of risk. Your cardiovascular health appears strong, and there’s no immediate cause for concern.",
    how_to_mimize:
      "Continue maintaining a balanced diet rich in fruits, vegetables, and lean proteins. Regular exercise, good sleep, and stress management will help keep your heart in excellent condition.",
    visit: "Routine annual health checkups are sufficient.",
    icon: { name: "HeartPulse", color: "#22C55E" }, 
  },
  {
    id: 1,
    column: "Stroke Risk",
    detection_catogery: "None",
    percent_confident: 65,
    doctor_reponse: "Currently no significant indicators for stroke.",
    how_to_mimize: "Continue a healthy lifestyle and monitor blood pressure.",
    visit: "Routine checkups are recommended.",
    icon: { name: "Activity", color: "#3B82F6" }, 
  },
  {
    id: 2,
    column: "Mental Health",
    detection_catogery: "None",
    percent_confident: 88,
    doctor_reponse:
      "You seem to handle stress well and maintain good emotional balance. There are no signs of anxiety or depression based on your current data.",
    how_to_mimize:
      "Keep prioritizing activities that support mental well-being — such as regular exercise, social interaction, and adequate rest.",
    visit: "No specialist visit required unless you experience mood changes.",
    icon: { name: "Brain", color: "#8B5CF6" }, 
  },
  {
    id: 3,
    column: "Sleep Quality",
    detection_catogery: "Normal",
    percent_confident: 92,
    doctor_reponse:
      "Your sleep patterns appear healthy, with consistent duration and quality. No major irregularities detected.",
    how_to_mimize:
      "Maintain a regular sleep schedule, avoid screens before bedtime, and create a calm sleeping environment.",
    visit: "No follow-up needed unless sleep issues develop.",
    icon: { name: "Moon", color: "#FACC15" },
  },
];

export function Results() {
  const user = useSelector((state) => state.user.value);
  const [messages, setMessages] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("chatMessages") || "[]");
    if (!stored || !stored.length) {
      return [
        {
          id: "1",
          sender: "doctor",
          message:
            "👋 Hello, I’m Dr. AI. I’ve reviewed your health report. How are you feeling today?",
          timestamp: new Date().toISOString(),
        },
      ];
    }
    return stored;
  });

  const [input, setInput] = useState("");
  const [userResults, setUserResults] = useState({});
  const [analysisResults, setAnalysisResults] = useState([]);

  
  useEffect(() => {
    let storedUserData = JSON.parse(localStorage.getItem("results") || "{}");
    setUserResults(storedUserData);

    let storedAnalysis = JSON.parse(
      localStorage.getItem("responses") || "[]"
    );
    console.log(storedUserData['predictions'])
    storedUserData["predictions"] = "";
    setAnalysisResults(storedUserData['predictions'].length ? storedUserData['predictions'] : dummyResults);

    const reportSummary = `
🩺 USER HEALTH REPORT SUMMARY

👤 USER INFORMATION
${Object.entries(storedUserData)
  .map(([key, value]) => `- ${key}: ${value}`)
  .join("\n")}

📊 PREDICTION RESULTS
${(storedAnalysis.length ? storedAnalysis : dummyResults)
  .map(
    (item, i) =>
      `${i + 1}. ${item.column}
   • Detection Category: ${item.detection_catogery}
   • Confidence: ${item.percent_confident}%
   • Doctor’s Response: ${item.doctor_reponse}
   • Minimization Tips: ${item.how_to_mimize}
   • Visit Suggestion: ${item.visit}`
  )
  .join("\n")}

🧾 END OF REPORT
Generated on: ${new Date().toLocaleString()}
`;
    console.log("🩺 FULL USER HEALTH REPORT:\n", reportSummary);
  }, []);

  const buildPrompt = (userQuestion) => {
    const userData = Object.entries(userResults)
      .map(([k, v]) => `- ${k}: ${v}`)
      .join("\n");

    const predictions = analysisResults
      .map(
        (r, i) =>
          `${i + 1}. ${r.column}: ${r.detection_catogery} (${
            r.percent_confident
          }%)\n   Doctor’s Note: ${r.doctor_reponse}`
      )
      .join("\n");

    const chatHistory = messages
      .map((m) => `${m.sender === "user" ? "User" : "Doctor"}: ${m.message}`)
      .join("\n");

    return `
    SYSTEM PROMPT:
    You are Doctor AI, a friendly and medically accurate health assistant.

    USER DATA:
    ${userData}

    HEALTH ANALYSIS:
    ${predictions}

    CHAT HISTORY:
    ${chatHistory}

    CURRENT QUESTION:
    User: ${userQuestion}
    `;
  };

  const doctorChat = useMutation({
    mutationFn: async (userQuestion) => {
      const prompt = buildPrompt(userQuestion);
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer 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`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openai/gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
          }),
        }
      );
      const data = await response.json();
      return (
        data.choices?.[0]?.message?.content ||
        "I'm sorry, I couldn’t process that."
      );
    },
    onMutate: (userQuestion) => {
      const userMsg = {
        id: Date.now().toString(),
        sender: "user",
        message: userQuestion,
        timestamp: new Date().toISOString(),
      };
      const typingMsg = {
        id: "typing",
        sender: "doctor",
        message: "",
        typing: true,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg, typingMsg]);
    },
    onSuccess: (responseText) => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === "typing"
            ? {
                ...m,
                typing: false,
                message: responseText,
                timestamp: new Date().toISOString(),
              }
            : m
        )
      );
    },
    onSettled: () => {
      setTimeout(() => {
        localStorage.setItem(
          "chatMessages",
          JSON.stringify(messages.filter((m) => m.message || m.typing))
        );
      }, 50);
    },
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    doctorChat.mutate(input.trim());
    setInput("");
  };

  const TypingDots = () => (
    <div className="flex items-center space-x-1 p-2 text-gray-500">
      <span className="dot animate-bounce">•</span>
      <span className="dot animate-bounce delay-150">•</span>
      <span className="dot animate-bounce delay-300">•</span>
    </div>
  );

  const generatePDFReport = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 14;
    let y = 20;

    
    doc.setFontSize(26);
    doc.setTextColor(239, 68, 68); 
    doc.text(`CheckUp Health Report`, pageWidth / 2, y, { align: "center" });

    y += 10;
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const userName = user || "Anonymous User";
    doc.text(`Generated for: ${userName}`, margin, y);
    y += 6;
    doc.text(`Date: ${new Date().toLocaleString()}`, margin, y);

    y += 10;
    doc.setFontSize(16);
    doc.setTextColor(239, 68, 68);
    doc.text("User Information", margin, y);
    y += 6;

    const userEntries = Object.entries(userResults);
    if (userEntries.length > 0) {
      autoTable(doc, {
        startY: y,
        head: [["Field", "Value"]],
        body: userEntries.map(([key, value]) => [key, value]),
        theme: "striped",
        headStyles: { fillColor: [239, 68, 68], textColor: 255 },
      });
      y = doc.lastAutoTable.finalY + 10;
    }


    doc.setFontSize(16);
    doc.setTextColor(239, 68, 68);
    doc.text("Doctor Insights", margin, y);
    y += 6;

    analysisResults.forEach((r, i) => {
      doc.setFontSize(13);
      doc.setTextColor(0, 0, 0);

      const title = `${i + 1}. ${r.column}`;
      const sectionTexts = [
        { label: "Doctor’s Response:", value: r.doctor_reponse },
        { label: "How to Minimize:", value: r.how_to_mimize },
        { label: "Suggested Visit:", value: r.visit },
      ];


      const checkPageSpace = (neededHeight = 20) => {
        const pageHeight = doc.internal.pageSize.getHeight();
        if (y + neededHeight > pageHeight - 20) {
          doc.addPage();
          y = 20;
        }
      };

      checkPageSpace(12);
      doc.text(title, margin, y);
      y += 6;

      doc.setFontSize(11);
      sectionTexts.forEach(({ label, value }) => {
        const wrapped = doc.splitTextToSize(value, pageWidth - margin * 2);
        const neededHeight = wrapped.length * 6 + 8;

        checkPageSpace(neededHeight);

        doc.text(`• ${label}`, margin + 4, y);
        y += 5;
        doc.text(wrapped, margin + 8, y);
        y += wrapped.length * 6 + 6;
      });

      y += 4;
    });

    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(
      "Disclaimer: This report is an AI-assisted health analysis tool meant to aid your doctor — not replace professional diagnosis.",
      margin,
      doc.internal.pageSize.getHeight() - 20,
      { maxWidth: pageWidth - margin * 2 }
    );

    // 💾 Save PDF
    doc.save(`CheckUp_Report_${userName.replace(/\s+/g, "_")}.pdf`);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white px-4 shadow-sm sticky top-0 z-10">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">CheckUp</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Results</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        <div className="flex bg-gray-100 h-[calc(100vh-4rem)] overflow-hidden">
          <div className="flex-1 flex flex-col items-center p-6 overflow-y-auto report-scroll">
            <div className="w-full max-w-4xl space-y-6 bg-white shadow-sm rounded-2xl p-6 border border-red-100">
              <div className="space-y-6">
                {analysisResults.map((q) => {
                  const IconComponent =
                    LucideIcons[q.icon?.name] || LucideIcons["HelpCircle"];
                  return (
                    <Card
                      key={q.id}
                      className="bg-white shadow-md border border-red-100"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <IconComponent
                              className="flex-shrink-0"
                              size={32}
                              style={{ color: q.icon?.color || "#6B7280" }}
                            />
                            <CardTitle className="text-xl text-gray-900">
                              {q.column}
                            </CardTitle>
                          </div>
                          <div className="text-sm text-red-600 font-medium">
                            {q.percent_confident}% Confident
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4 text-gray-700">
                        <p>
                          Detection indicates:{" "}
                          <span className="font-semibold text-red-600">
                            {q.detection_catogery}
                          </span>{" "}
                          with confidence{" "}
                          <span className="font-semibold text-red-600">
                            {q.percent_confident}%
                          </span>
                          .
                        </p>
                        <Separator className="bg-red-100" />
                        <div>
                          <p className="font-semibold text-gray-800 mb-1">
                            Doctor's Insight
                          </p>
                          <p className="text-sm text-gray-600">
                            {q.doctor_reponse}
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 mb-1">
                            How to Minimize Risk
                          </p>
                          <p className="text-sm text-gray-600">
                            {q.how_to_mimize}
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800 mb-1">
                            Suggested Next Steps
                          </p>
                          <p className="text-sm text-gray-600">{q.visit}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mt-4 mb-1">
                            Confidence Level
                          </p>
                          <Progress
                            value={q.percent_confident}
                            className="h-2 bg-red-200"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              <div className="flex justify-end pt-6">
                <Button
                  variant="outline"
                  className="border-red-500 text-red-600 hover:bg-red-50"
                  onClick={generatePDFReport}
                >
                  <FileDown className="w-4 h-4 mr-2" />
                  Download Full Report
                </Button>
              </div>
            </div>
          </div>
          <div className="w-[400px] border-l bg-white flex flex-col">
            <div className="p-4 border-b font-semibold text-gray-700 bg-white flex items-center gap-2">
              <img
                src="https://api.dicebear.com/9.x/lorelei/svg?flip=false"
                alt="Doctor AI"
                className="w-8 h-8 rounded-full"
              />
              💬 Chat with Doctor AI
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 flex flex-col-reverse">
              {messages
                .slice()
                .reverse()
                .map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.sender === "doctor" && !msg.typing && (
                      <img
                        src="https://api.dicebear.com/9.x/lorelei/svg?flip=false"
                        alt="Doctor AI"
                        className="w-8 h-8 rounded-full"
                      />
                    )}
                    <div className="flex flex-col max-w-[75%]">
                      {!msg.typing && (
                        <span
                          className={`text-xs font-medium mb-1 ${
                            msg.sender === "user"
                              ? "text-red-500 text-right"
                              : "text-gray-600"
                          }`}
                        >
                          {msg.sender === "user" ? "You" : "Doctor AI"}
                        </span>
                      )}
                      <div
                        className={`rounded-2xl p-3 text-sm ${
                          msg.sender === "user"
                            ? "bg-red-100 text-gray-800 self-end"
                            : "bg-gray-200 text-gray-700"
                        } ${msg.typing ? "italic text-gray-500" : ""}`}
                      >
                        {msg.typing ? <TypingDots /> : msg.message}
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center p-3 border-t gap-2 bg-white"
            >
              <input
                type="text"
                className="flex-1 rounded-full border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                placeholder="Ask the doctor something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={doctorChat.isLoading}
              />
              <Button
                type="submit"
                className="bg-red-500 hover:bg-red-600 text-white"
                disabled={doctorChat.isLoading}
              >
                Send
              </Button>
            </form>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

<style jsx global>{`
  .no-scrollbar::-webkit-scrollbar,
  .report-scroll::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar,
  .report-scroll {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .dot {
    display: inline-block;
    font-size: 24px;
  }
  .animate-bounce {
    animation: bounce 0.6s infinite;
  }
  .delay-150 {
    animation-delay: 0.15s;
  }
  .delay-300 {
    animation-delay: 0.3s;
  }
  @keyframes bounce {
    0%,
    80%,
    100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-8px);
    }
  }
`}</style>;
