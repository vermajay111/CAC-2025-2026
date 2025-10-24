import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/utils/TokenRefresh";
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
import { Card, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Loading } from "./loading";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


const fetchQuestions = async () => {
  const response = await axiosInstance.get(
    "http://127.0.0.1:8000/models/send_questions"
  );
  return response.data.questions;
};

const submitQuestionnaire = async (payload) => {
  const response = await axiosInstance.post(
    "http://127.0.0.1:8000/models/make_general_infrence",
    payload
  );
  return response.data;
};

export function Questions() {
  const navigate = useNavigate();

  const [responses, setResponses] = useState(() => {
    const saved = localStorage.getItem("responses");
    return saved ? JSON.parse(saved) : {};
  });

  const {
    data: questions,
    isLoading: loadingQuestions,
    isError,
  } = useQuery({
    queryKey: ["questions"],
    queryFn: fetchQuestions,
  });

  const mutation = useMutation({
    mutationFn: submitQuestionnaire,
    onSuccess: (data) => {
      localStorage.setItem("results", JSON.stringify(data));
      navigate("/results");
    },
    onError: (error) => {
      console.error("❌ Error submitting form:", error);
      alert("❌ Failed to submit your responses. Please try again.");
    },
  });

  
  const handleChange = (usable_id, value) => {
    const updated = { ...responses, [usable_id]: value };
    setResponses(updated);
    localStorage.setItem("responses", JSON.stringify(updated));
  };

 
  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!questions) return;

    const transformed = questions.map((q) => {
      let value = responses[q.usable_id] || null;

      if (q.type === "categorical" && q.options && value) {
        if (typeof q.options === "object" && !Array.isArray(q.options)) {
          value = q.options[value];
        }
      }

      return {
        id: q.usable_id,
        value,
      };
    });

    console.log(" Transformed Payload Sent to Backend:", transformed);
    mutation.mutate(transformed);
  };

  // 🔹 Loading and error handling
  if (loadingQuestions || mutation.isPending) return <Loading />;
  if (isError)
    return (
      <p className="text-center text-red-500 mt-10">
        Failed to load questions.
      </p>
    );

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Header */}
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
                <BreadcrumbPage>Questionnaire</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Main Content */}
        <div className="flex flex-col items-center bg-gray-100 text-black h-full">
          <div className="w-full max-w-2xl text-center py-8 px-6">
            <Heart size={48} className="mx-auto mb-4 text-red-500" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Let’s Get Started
            </h1>
            <p className="text-gray-600 text-base">
              Please answer the following questions to generate your private
              health report.
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative w-full max-w-3xl flex flex-col flex-1 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl shadow-sm overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 hide-scrollbar">
              {questions.map((q, index) => (
                <Card
                  key={q.usable_id}
                  className="rounded-xl border border-gray-200 bg-gray-50 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <CardContent className="p-3 text-left">
                    <p className="font-medium text-gray-900 text-sm mb-2">
                      {index + 1}. {q.question}
                    </p>

                    {q.type === "categorical" ? (
                      <div className="flex flex-wrap gap-3 mt-1">
                        {Array.isArray(q.options)
                          ? q.options.map((opt) => (
                              <label
                                key={opt}
                                className="inline-flex items-center text-sm bg-gray-100 hover:bg-red-50 px-3 py-1.5 rounded-md border border-gray-200 cursor-pointer transition-colors"
                              >
                                <input
                                  type="radio"
                                  name={q.usable_id}
                                  value={opt}
                                  checked={responses[q.usable_id] === opt}
                                  onChange={(e) =>
                                    handleChange(q.usable_id, e.target.value)
                                  }
                                  className="mr-2 accent-red-500"
                                />
                                {opt}
                              </label>
                            ))
                          : Object.keys(q.options).map((label) => (
                              <label
                                key={label}
                                className="inline-flex items-center text-sm bg-gray-100 hover:bg-red-50 px-3 py-1.5 rounded-md border border-gray-200 cursor-pointer transition-colors"
                              >
                                <input
                                  type="radio"
                                  name={q.usable_id}
                                  value={label}
                                  checked={responses[q.usable_id] === label}
                                  onChange={(e) =>
                                    handleChange(q.usable_id, e.target.value)
                                  }
                                  className="mr-2 accent-red-500"
                                />
                                {label}
                              </label>
                            ))}
                      </div>
                    ) : (
                      <input
                        type={
                          q.type === "int" || q.type === "float"
                            ? "number"
                            : "text"
                        }
                        placeholder={`Enter ${q.column}`}
                        value={responses[q.usable_id] || ""}
                        onChange={(e) =>
                          handleChange(q.usable_id, e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 bg-white"
                      />
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Fade & Submit */}
            <div className="absolute bottom-16 left-0 right-0 h-12 bg-gradient-to-t from-white/90 to-transparent pointer-events-none" />
            <div className="sticky bottom-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 p-4 flex justify-end">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button type="button" disabled={mutation.isLoading}>
                    {mutation.isLoading ? "Submitting..." : "Submit Answers"}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Medical Disclaimer</AlertDialogTitle>
                    <AlertDialogDescription className="text-gray-700">
                      The information generated by this tool is for{" "}
                      <b>educational and informational purposes only</b>. It is{" "}
                      <b>not a substitute</b> for professional medical advice,
                      diagnosis, or treatment.
                      <br />
                      <br />
                      Always seek the guidance of a qualified healthcare
                      provider. By continuing, you acknowledge that this report
                      is designed to <b>assist your doctor, not replace them</b>
                      .
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSubmit}>
                      I Understand
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </form>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
