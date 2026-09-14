"use client"

import React, { useState } from "react"
import { CheckCircle2, XCircle, ArrowRight, Sparkles, Calculator, HelpCircle, Trophy, Flame, Clock } from "lucide-react"

interface Question {
  id: string
  subject: "Quantitative" | "Verbal"
  prompt: string
  options: { label: string; text: string }[]
  correctAnswer: string
  explanation: string
  ruleTip: string
  difficulty: "Medium" | "Hard"
}

const sampleQuestions: Question[] = [
  {
    id: "q1",
    subject: "Quantitative",
    prompt: "Quantity A: The units digit of 7^43\nQuantity B: The units digit of 3^37",
    options: [
      { label: "A", text: "Quantity A is greater" },
      { label: "B", text: "Quantity B is greater" },
      { label: "C", text: "The two quantities are equal" },
      { label: "D", text: "The relationship cannot be determined" },
    ],
    correctAnswer: "C",
    explanation:
      "Powers of 7 ending units digits repeat cyclically every 4 powers: 7, 9, 3, 1. Since 43 = 4×10 + 3, the units digit of 7^43 is 3. Powers of 3 units digits repeat: 3, 9, 7, 1. Since 37 = 4×9 + 1, the units digit of 3^37 is 3. Both quantities equal 3.",
    ruleTip: "Pro-Tip: When comparing exponential terms in GRE Quantitative Reasoning, check modular cyclical patterns of 4 for units digits.",
    difficulty: "Medium",
  },
  {
    id: "q2",
    subject: "Verbal",
    prompt:
      "Despite the author's reputation for ________ prose, her latest monograph surprised critics with its remarkably accessible, lucid arguments.",
    options: [
      { label: "A", text: "pellucid" },
      { label: "B", text: "turgid" },
      { label: "C", text: "perspicuous" },
      { label: "D", text: "prosaic" },
      { label: "E", text: "succinct" },
    ],
    correctAnswer: "B",
    explanation:
      "The contrast shift word 'Despite' opposes the blank with 'accessible, lucid'. The blank requires a word denoting convoluted, bombastic, or difficult writing. 'Turgid' means congested or grandiloquent, providing the exact required contrast.",
    ruleTip: "Pro-Tip: In GRE Text Completion, identify the pivot ('Despite') before checking synonyms. Anticipate the word charge (+ or -).",
    difficulty: "Hard",
  },
]

export function InteractiveHeroWidget() {
  const [activeTab, setActiveTab] = useState<"diagnostic" | "calculator">("diagnostic")
  
  // Diagnostic Question State
  const [currentQIndex, setCurrentQIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)

  // Target Score Calculator State
  const [currentScore, setCurrentScore] = useState(302)
  const [targetScore, setTargetScore] = useState(326)

  const currentQ = sampleQuestions[currentQIndex]
  const isCorrect = selectedOption === currentQ.correctAnswer

  const handleSelectOption = (label: string) => {
    setSelectedOption(label)
    setShowExplanation(true)
  }

  const handleNextQuestion = () => {
    setSelectedOption(null)
    setShowExplanation(false)
    setCurrentQIndex((prev) => (prev === 0 ? 1 : 0))
  }

  // Calculator calculations
  const scoreDelta = Math.max(0, targetScore - currentScore)
  const estimatedWeeks = Math.max(4, Math.round(scoreDelta * 0.85 + 3))
  const studyHoursPerWeek = scoreDelta > 15 ? 16 : scoreDelta > 8 ? 12 : 8
  const estimatedPercentile = targetScore >= 330 ? "98th" : targetScore >= 320 ? "88th" : targetScore >= 310 ? "70th" : "50th"

  return (
    <div className="w-full max-w-xl mx-auto bg-white rounded-[20px] border border-slate-200 shadow-xl overflow-hidden text-left transition-all">
      {/* Widget Navigation Tabs */}
      <div className="flex border-b border-slate-100 bg-slate-50/80 p-1.5">
        <button
          onClick={() => setActiveTab("diagnostic")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs md:text-sm font-medium transition-all ${
            activeTab === "diagnostic"
              ? "bg-white text-slate-900 shadow-sm font-semibold border border-slate-200/60"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <HelpCircle className="w-4 h-4 text-blue-600" />
          <span>Quick Sample Question</span>
          <span className="hidden sm:inline-block bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.5 rounded-full font-semibold">
            Interactive
          </span>
        </button>
        <button
          onClick={() => setActiveTab("calculator")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs md:text-sm font-medium transition-all ${
            activeTab === "calculator"
              ? "bg-white text-slate-900 shadow-sm font-semibold border border-slate-200/60"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          <Calculator className="w-4 h-4 text-amber-600" />
          <span>Score & Study Calculator</span>
        </button>
      </div>

      {/* TAB 1: DIAGNOSTIC SAMPLE QUESTION */}
      {activeTab === "diagnostic" && (
        <div className="p-5 md:p-6 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">{currentQ.subject} Section</span>
              <span className="text-slate-300">•</span>
              <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                {currentQ.difficulty} Difficulty
              </span>
            </div>
            <button
              onClick={handleNextQuestion}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 hover:underline cursor-pointer"
            >
              Try {currentQIndex === 0 ? "Verbal" : "Quant"} Question
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70 text-slate-900 text-sm leading-relaxed font-medium">
            {currentQ.prompt.split("\n").map((line, idx) => (
              <p key={idx} className={idx > 0 ? "mt-2 font-mono text-xs text-slate-700 bg-white p-2 rounded border border-slate-200" : ""}>
                {line}
              </p>
            ))}
          </div>

          {/* Option list */}
          <div className="space-y-2">
            {currentQ.options.map((opt) => {
              const isSelected = selectedOption === opt.label
              const isOptionCorrect = opt.label === currentQ.correctAnswer

              let buttonStyle = "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/40 text-slate-800"
              if (showExplanation) {
                if (isOptionCorrect) {
                  buttonStyle = "border-emerald-500 bg-emerald-50/70 text-emerald-950 font-semibold"
                } else if (isSelected && !isOptionCorrect) {
                  buttonStyle = "border-red-400 bg-red-50/70 text-red-950"
                } else {
                  buttonStyle = "border-slate-200 bg-slate-50 text-slate-400 opacity-60"
                }
              }

              return (
                <button
                  key={opt.label}
                  onClick={() => handleSelectOption(opt.label)}
                  disabled={showExplanation}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border text-xs md:text-sm text-left transition-all cursor-pointer ${buttonStyle}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-semibold shrink-0 ${
                        showExplanation && isOptionCorrect
                          ? "bg-emerald-600 text-white"
                          : showExplanation && isSelected
                          ? "bg-red-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span>{opt.text}</span>
                  </div>
                  {showExplanation && isOptionCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {showExplanation && isSelected && !isOptionCorrect && (
                    <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Result & Explanation Feedback */}
          {showExplanation && (
            <div className="mt-3 p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center gap-2 text-xs font-semibold">
                {isCorrect ? (
                  <span className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Correct Answer ({currentQ.correctAnswer})
                  </span>
                ) : (
                  <span className="text-red-600 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> Incorrect. Correct answer is ({currentQ.correctAnswer})
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{currentQ.explanation}</p>
              <div className="text-[11px] text-amber-800 bg-amber-50 p-2 rounded border border-amber-200/60 font-medium">
                {currentQ.ruleTip}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: SCORE & STUDY CALCULATOR */}
      {activeTab === "calculator" && (
        <div className="p-5 md:p-6 space-y-5">
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="current-score" className="font-semibold text-slate-700">Your Current Baseline Score</label>
              <span className="font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                {currentScore} / 340
              </span>
            </div>
            <input
              id="current-score"
              type="range"
              min="280"
              max="330"
              step="2"
              value={currentScore}
              onChange={(e) => {
                const val = Number(e.target.value)
                setCurrentScore(val)
                if (val >= targetScore) setTargetScore(val + 6)
              }}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>280 (Diagnostic baseline)</span>
              <span>310 (Good start)</span>
              <span>330 (Competitive)</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <label htmlFor="target-score" className="font-semibold text-slate-700">Your Target GRE Goal</label>
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                {targetScore} / 340 ({estimatedPercentile} percentile)
              </span>
            </div>
            <input
              id="target-score"
              type="range"
              min={Math.max(290, currentScore + 2)}
              max="340"
              step="2"
              value={targetScore}
              onChange={(e) => setTargetScore(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {/* Dynamic Plan Output Matrix */}
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center text-blue-600 mb-1">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-base md:text-lg font-bold text-slate-900">{estimatedWeeks} wks</div>
              <div className="text-[10px] text-slate-500 font-medium">Estimated Timeline</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center text-amber-600 mb-1">
                <Flame className="w-4 h-4" />
              </div>
              <div className="text-base md:text-lg font-bold text-slate-900">{studyHoursPerWeek} hrs</div>
              <div className="text-[10px] text-slate-500 font-medium">Weekly Study Target</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-center">
              <div className="flex items-center justify-center text-emerald-600 mb-1">
                <Trophy className="w-4 h-4" />
              </div>
              <div className="text-base md:text-lg font-bold text-emerald-700">+{scoreDelta} pts</div>
              <div className="text-[10px] text-slate-500 font-medium">Score Leap</div>
            </div>
          </div>

          <div className="bg-blue-50/60 rounded-xl p-3 text-xs text-blue-900 border border-blue-100 flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Recommended Focus:</span>{" "}
              {scoreDelta > 15
                ? "Complete 44 Sub-Courses path with foundations in Quant Algebra & Verbal Sentence Equivalence."
                : "Targeted high-yield modules in Data Analysis, Geometry, and Reading Comprehension."}
            </div>
          </div>
        </div>
      )}

      {/* Widget Footer CTA */}
      <div className="bg-slate-50 border-t border-slate-100 px-5 py-3 flex items-center justify-between">
        <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          Diagnostic engine active
        </span>
        <a
          href="/register"
          className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline"
        >
          Full diagnostic test on signup <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  )
}
