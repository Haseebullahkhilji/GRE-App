"use client"

import React, { useState } from "react"
import Link from "next/link"
import { BookOpen, CheckCircle, ArrowRight, Layers, Award, Sparkles, Brain, PenTool } from "lucide-react"
import { Button } from "@/components/ui/button"

type SectionType = "quant" | "verbal" | "awa"

interface SubCourse {
  id: string
  title: string
  category: string
  lessons: number
  quizzes: number
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  summary: string
  keyTopics: string[]
  pricePkr: number
}

const curriculumData: Record<SectionType, SubCourse[]> = {
  quant: [
    {
      id: "q-alg",
      title: "Advanced Algebra, Quadratics & Functions",
      category: "Quantitative",
      lessons: 14,
      quizzes: 8,
      difficulty: "Advanced",
      summary: "Master nonlinear systems, functional notation, quadratic inequalities, and symbol functions.",
      keyTopics: ["Quadratic Inequalities", "Domain & Range", "Nested Functions", "Absolute Value"],
      pricePkr: 2500,
    },
    {
      id: "q-arith",
      title: "Number Properties & Modular Arithmetic",
      category: "Quantitative",
      lessons: 12,
      quizzes: 6,
      difficulty: "Intermediate",
      summary: "Deep dive into prime factorizations, remainders cycles, divisibility rules, and units digit patterns.",
      keyTopics: ["Remainders Cycles", "Prime Factorization", "LCM & GCD", "Units Digits"],
      pricePkr: 2500,
    },
    {
      id: "q-data",
      title: "Data Interpretation & Statistics",
      category: "Quantitative",
      lessons: 10,
      quizzes: 5,
      difficulty: "Intermediate",
      summary: "Analyze complex multi-graph data sets, box plots, standard deviations, and normal distributions.",
      keyTopics: ["Standard Deviation", "Normal Distributions", "Multi-Axis Graphs", "Percentile Ranks"],
      pricePkr: 2500,
    },
    {
      id: "q-geo",
      title: "Coordinate & 3D Geometry",
      category: "Quantitative",
      lessons: 11,
      quizzes: 6,
      difficulty: "Advanced",
      summary: "Solve circle equations, polygon properties, 3D cylinder/prism volumes, and coordinate translations.",
      keyTopics: ["Circle Inscriptions", "Slope Properties", "Cylinders & Solids", "Right Triangles"],
      pricePkr: 2500,
    },
    {
      id: "q-prob",
      title: "Permutations, Combinations & Probability",
      category: "Quantitative",
      lessons: 9,
      quizzes: 5,
      difficulty: "Advanced",
      summary: "Understand slots methods, circular arrangements, conditional probability, and mutually exclusive events.",
      keyTopics: ["Combinatorics", "Conditional Probability", "Independent Events", "Arrangements"],
      pricePkr: 2500,
    },
    {
      id: "q-rates",
      title: "Rates, Work, Mixtures & Percentages",
      category: "Quantitative",
      lessons: 10,
      quizzes: 5,
      difficulty: "Beginner",
      summary: "Deconstruct simultaneous work problems, weighted averages, speed-distance-time, and interest formulas.",
      keyTopics: ["Combined Rates", "Mixture Formulas", "Relative Speed", "Percent Increase/Decrease"],
      pricePkr: 2500,
    },
  ],
  verbal: [
    {
      id: "v-tc",
      title: "Text Completion Logic & Double/Triple Blanks",
      category: "Verbal",
      lessons: 16,
      quizzes: 10,
      difficulty: "Advanced",
      summary: "Decode structural pivots, contrast indicators, and semantic polarity across complex multisentence blanks.",
      keyTopics: ["Polarity Analysis", "Contrast Keywords", "Semantic Consistency", "Trap Identification"],
      pricePkr: 2500,
    },
    {
      id: "v-se",
      title: "Sentence Equivalence & Synonym Pairing",
      category: "Verbal",
      lessons: 12,
      quizzes: 8,
      difficulty: "Intermediate",
      summary: "Master pair identification, nuance detection, and eliminating near-synonyms with divergent meanings.",
      keyTopics: ["Synonym Clusters", "Contextual Fit", "Connotation Traps", "Near-Synonym Pitfalls"],
      pricePkr: 2500,
    },
    {
      id: "v-rc",
      title: "Long Reading Comprehension & Structural Mapping",
      category: "Verbal",
      lessons: 15,
      quizzes: 9,
      difficulty: "Advanced",
      summary: "Read actively without getting bogged down in jargon; identify authorial stance, main idea, and passage logic.",
      keyTopics: ["Structural Roadmapping", "Authorial Attitude", "Inference Questions", "Primary Purpose"],
      pricePkr: 2500,
    },
    {
      id: "v-cr",
      title: "Critical Reasoning: Assumptions & Weakeners",
      category: "Verbal",
      lessons: 11,
      quizzes: 6,
      difficulty: "Intermediate",
      summary: "Dissect premises, unstated assumptions, causal fallacies, and strengthener/weakener answer choices.",
      keyTopics: ["Negation Test", "Causal Fallacies", "Strengthen & Weaken", "Paradox Resolution"],
      pricePkr: 2500,
    },
    {
      id: "v-vocab",
      title: "High-Frequency 1,200 GRE Vocabulary Clusters",
      category: "Verbal",
      lessons: 20,
      quizzes: 12,
      difficulty: "Intermediate",
      summary: "Thematic memory clusters and etymological roots instead of dry alphabetical flashcard memorization.",
      keyTopics: ["Root Words & Prefixes", "Thematic Mnemonics", "Secondary Meanings", "Spaced Repetition"],
      pricePkr: 2500,
    },
  ],
  awa: [
    {
      id: "a-issue",
      title: "Analyze an Issue Essay Architecture",
      category: "Analytical Writing",
      lessons: 8,
      quizzes: 4,
      difficulty: "Intermediate",
      summary: "Step-by-step 30-minute essay formulation: thesis construction, counter-argumentation, and cohesive flow.",
      keyTopics: ["Thesis Formulation", "3-Point Counterargument", "Real-World Exemplars", "Timed Writing Drill"],
      pricePkr: 2500,
    },
    {
      id: "a-rubric",
      title: "Score 6.0 Essay Dissection & AI Grading Rubric",
      category: "Analytical Writing",
      lessons: 6,
      quizzes: 3,
      difficulty: "Advanced",
      summary: "Deconstruct ETS scoring benchmarks, lexical variety requirements, and sentence structure variation.",
      keyTopics: ["ETS Benchmark Dissection", "Lexical Sophistication", "Syntactic Variety", "Rubric Checklist"],
      pricePkr: 2500,
    },
  ],
}

export function CurriculumExplorer() {
  const [activeSection, setActiveSection] = useState<SectionType>("quant")

  const courses = curriculumData[activeSection]

  return (
    <div className="w-full space-y-8">
      {/* Category Navigation Pills */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => setActiveSection("quant")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
            activeSection === "quant"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <Brain className="w-4 h-4" />
          Quantitative Reasoning
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${activeSection === "quant" ? "bg-blue-700 text-blue-100" : "bg-slate-100 text-slate-600"}`}>
            20 Sub-Courses
          </span>
        </button>

        <button
          onClick={() => setActiveSection("verbal")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
            activeSection === "verbal"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Verbal Reasoning
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${activeSection === "verbal" ? "bg-blue-700 text-blue-100" : "bg-slate-100 text-slate-600"}`}>
            18 Sub-Courses
          </span>
        </button>

        <button
          onClick={() => setActiveSection("awa")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
            activeSection === "awa"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-200"
          }`}
        >
          <PenTool className="w-4 h-4" />
          Analytical Writing (AWA)
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${activeSection === "awa" ? "bg-blue-700 text-blue-100" : "bg-slate-100 text-slate-600"}`}>
            6 Sub-Courses
          </span>
        </button>
      </div>

      {/* Sub-Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => {
          const diffBadgeColor =
            course.difficulty === "Advanced"
              ? "bg-purple-50 text-purple-700 border-purple-200"
              : course.difficulty === "Intermediate"
              ? "bg-blue-50 text-blue-700 border-blue-200"
              : "bg-emerald-50 text-emerald-700 border-emerald-200"

          return (
            <div
              key={course.id}
              className="bg-white rounded-[14px] border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-blue-300 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2.5 py-1 rounded-md font-semibold border ${diffBadgeColor}`}>
                    {course.difficulty}
                  </span>
                  <div className="text-xs text-slate-500 font-medium flex items-center gap-3">
                    <span>{course.lessons} Video Lessons</span>
                    <span>•</span>
                    <span>{course.quizzes} Quizzes</span>
                  </div>
                </div>

                <h3 className="font-heading font-semibold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">
                  {course.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {course.summary}
                </p>

                {/* Key topics pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {course.keyTopics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-200/70 font-medium"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer with Price & Actions */}
              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Available individually</div>
                  <div className="text-base font-bold text-slate-900">
                    Rs {course.pricePkr.toLocaleString()}
                  </div>
                </div>
                <Link href="/store">
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-slate-300 hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600 text-xs font-semibold rounded-[10px]"
                  >
                    View Module
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </div>
          )
        })}
      </div>

      {/* Modular Purchase Callout Strip */}
      <div className="bg-slate-100/80 rounded-[20px] p-6 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-heading font-semibold text-slate-900 text-base">
              Only need help with specific weak areas?
            </h4>
            <p className="text-sm text-slate-600">
              Unlike international prep providers that force a $500 all-or-nothing purchase, you can purchase individual sub-courses starting at just Rs 2,500.
            </p>
          </div>
        </div>
        <Link href="/store">
          <Button className="bg-[#172554] hover:bg-[#0f172a] text-white font-semibold shrink-0 rounded-[10px] px-6">
            Browse All 44 Sub-Courses
          </Button>
        </Link>
      </div>
    </div>
  )
}
