import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Video,
  Award,
  Users,
  Clock,
  ArrowRight,
  TrendingUp,
  HelpCircle,
  Smartphone,
  Star,
  Lock,
  Check,
  X,
} from "lucide-react"
import { InteractiveHeroWidget } from "@/components/landing/InteractiveHeroWidget"
import { CurriculumExplorer } from "@/components/landing/CurriculumExplorer"
import { LandingFaq } from "@/components/landing/LandingFaq"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* 1. ACADEMIC HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-[10px] bg-[#172554] text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-slate-900 tracking-tight block leading-tight">
                GRE Tutoring
              </span>
              <span className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider block">
                SaaS Learning Platform
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            <Link href="#diagnostic" className="hover:text-blue-600 transition-colors">
              Diagnostic Tool
            </Link>
            <Link href="#curriculum" className="hover:text-blue-600 transition-colors">
              44 Sub-Courses
            </Link>
            <Link href="#features" className="hover:text-blue-600 transition-colors">
              Platform Features
            </Link>
            <Link href="#comparison" className="hover:text-blue-600 transition-colors">
              Why Us
            </Link>
            <Link href="#pricing" className="hover:text-blue-600 transition-colors">
              Pricing
            </Link>
            <Link href="#faq" className="hover:text-blue-600 transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-blue-600 px-3 py-2 transition-colors">
              Log In
            </Link>
            <Link href="/register">
              <Button className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm px-4.5 py-2 rounded-[10px] shadow-sm transition-all">
                Get Started
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section className="relative pt-12 pb-20 md:pt-18 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/60 to-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Hero Copy */}
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-800 border border-blue-200/70 px-3.5 py-1.5 rounded-full text-xs font-semibold">
                  <span>🇵🇰</span>
                  <span>Engineered for Pakistani Scholars & Graduate Applicants</span>
                </div>

                <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-[3.25rem] text-slate-900 leading-[1.12] tracking-tight">
                  Master the GRE with Structure. Aim for{" "}
                  <span className="text-[#2563EB] underline decoration-blue-200 decoration-wavy underline-offset-6">
                    325+
                  </span>{" "}
                  with Confidence.
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  44 modular sub-courses covering Quantitative, Verbal, and AWA. Experience adaptive quizzes, 24/7 AI doubt resolution with tutor escalation, and flexible purchasing via JazzCash, Easypaisa, or Cards.
                </p>

                {/* Primary CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                  <Link href="/register" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-base px-7 py-3 rounded-[10px] shadow-md shadow-blue-600/20"
                    >
                      Start Learning Free
                      <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </Link>

                  <Link href="/store" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-slate-300 text-[#172554] hover:bg-slate-100 font-semibold text-base px-6 py-3 rounded-[10px]"
                    >
                      Browse 44 Sub-Courses
                    </Button>
                  </Link>
                </div>

                {/* Social Proof & Trust Badges */}
                <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-y-3 gap-x-6 text-xs text-slate-600 font-medium">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                    </div>
                    <span className="font-bold text-slate-900">4.9/5</span>
                    <span>Student Rating</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-900">+11 Pts</span>
                    <span>Avg. Score Jump</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-600" />
                    <span>Encrypted Video DRM</span>
                  </div>
                </div>
              </div>

              {/* Right Hero: Interactive Diagnostic & Study Estimator */}
              <div id="diagnostic" className="lg:col-span-6">
                <InteractiveHeroWidget />
              </div>
            </div>
          </div>
        </section>

        {/* 3. PLATFORM STATISTICS BAR */}
        <section className="bg-white border-y border-slate-200 py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
              <div className="pt-4 md:pt-0">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#172554]">44</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">Modular Sub-Courses</div>
                <div className="text-xs text-slate-500 mt-0.5">Quant, Verbal, & AWA</div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#2563EB]">2,500+</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">Practice Questions</div>
                <div className="text-xs text-slate-500 mt-0.5">With step-by-step logic</div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-emerald-600">+11 Pts</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">Average Score Gain</div>
                <div className="text-xs text-slate-500 mt-0.5">Verified across cohorts</div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-[#D97706]">Rs 2,500</div>
                <div className="text-sm font-semibold text-slate-900 mt-1">Single-Module Pricing</div>
                <div className="text-xs text-slate-500 mt-0.5">JazzCash & Easypaisa supported</div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CURRICULUM EXPLORER SECTION */}
        <section id="curriculum" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100">
                Granular Architecture
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
                Explore All 44 Sub-Courses
              </h2>
              <p className="text-slate-600 text-base">
                Stop paying for lessons you don't need. Our curriculum is partitioned into targeted modules so you can master your specific weak areas.
              </p>
            </div>

            <CurriculumExplorer />
          </div>
        </section>

        {/* 5. CORE PLATFORM FEATURES (BYJUS MERGED REGISTER) */}
        <section id="features" className="py-20 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100">
                Learning Science & Technology
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
                Everything You Need to Beat the GRE
              </h2>
              <p className="text-slate-600 text-base">
                Designed to maintain adult learner momentum with intelligent practice, real-time analytics, and personalized guidance.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1: Adaptive Quizzes */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-blue-100 text-blue-700 flex items-center justify-center">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-slate-900">
                  Adaptive Practice Quizzes
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Evaluate your retention after every single lesson with timed mini-quizzes, ETS-style traps identification, and circular score rings.
                </p>
                <div className="text-xs font-semibold text-blue-700 flex items-center gap-1">
                  Instant answer diagnostics <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 2: Gamified Streaks & Badges */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-amber-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-amber-100 text-[#D97706] flex items-center justify-center">
                  <Award className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-semibold text-lg text-slate-900">
                    Streaks & Milestone Badges
                  </h3>
                  <span className="text-[10px] bg-amber-50 text-[#D97706] font-bold px-2 py-0.5 rounded border border-amber-200">
                    Gamification
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Build daily study habits with streak flame multipliers and unlock 18 achievement badges as you master Quantitative and Verbal modules.
                </p>
                <div className="text-xs font-semibold text-[#D97706] flex items-center gap-1">
                  Daily consistency rewards <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 3: AI Doubt Clearing + Faculty Escalation */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-sky-100 text-sky-700 flex items-center justify-center">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-slate-900">
                  AI Doubt Resolution & Tutors
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Never stay stuck. Ask questions directly below any lesson for instant AI explanations, with 1-click escalation to certified human GRE faculty.
                </p>
                <div className="text-xs font-semibold text-sky-700 flex items-center gap-1">
                  24/7 Question threads <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 4: Live Cohorts & Replay Vault */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-indigo-100 text-indigo-700 flex items-center justify-center">
                  <Video className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-slate-900">
                  Live Masterclasses & Replays
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Participate in interactive weekend strategy sessions covering hard-level Quant and tricky RC passages, with unlimited archive replay access.
                </p>
                <div className="text-xs font-semibold text-indigo-700 flex items-center gap-1">
                  Full replay library <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 5: Anti-Piracy DRM Protection */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-slate-200 text-slate-700 flex items-center justify-center">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-slate-900">
                  Enterprise Video Player (DRM)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Stream high-definition lesson videos with bandwidth-saving adaptive streaming, dynamic watermarking, and zero unauthorized piracy.
                </p>
                <div className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  High-speed bufferless playback <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Feature 6: Real-time Analytics & Sponsor Connect */}
              <div className="bg-[#F8FAFC] rounded-[14px] border border-slate-200 p-6 space-y-4 hover:border-blue-300 transition-all">
                <div className="w-12 h-12 rounded-[10px] bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-slate-900">
                  Progress Analytics & Parent Connect
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Track question accuracy by sub-topic, identify time-drains, and optionally share verified weekly progress reports with parents or sponsors.
                </p>
                <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  Cohort & pace tracking <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. COMPARISON MATRIX: WHY CHOOSE GRE TUTORING */}
        <section id="comparison" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100">
                Transparent Comparison
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
                How We Compare
              </h2>
              <p className="text-slate-600 text-base">
                See why smart graduate school applicants prefer GRE Tutoring over rigid academies and overpriced US prep tools.
              </p>
            </div>

            <div className="bg-white rounded-[20px] border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80">
                    <th className="p-4.5 font-heading font-semibold text-slate-700">Prep Dimension</th>
                    <th className="p-4.5 font-heading font-bold text-blue-700 bg-blue-50/50">
                      GRE Tutoring SaaS
                    </th>
                    <th className="p-4.5 font-heading font-semibold text-slate-500">US Platforms (Magoosh/Manhattan)</th>
                    <th className="p-4.5 font-heading font-semibold text-slate-500">Local Physical Academies</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-4.5 font-medium text-slate-900">Modular Purchasing (Single Topics)</td>
                    <td className="p-4.5 font-semibold text-emerald-700 bg-blue-50/30 flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600" /> Yes (From Rs 2,500)
                    </td>
                    <td className="p-4.5 text-slate-500">
                      <span className="flex items-center gap-1.5"><X className="w-4 h-4 text-red-400" /> No ($400-$900 all-or-nothing)</span>
                    </td>
                    <td className="p-4.5 text-slate-500">
                      <span className="flex items-center gap-1.5"><X className="w-4 h-4 text-red-400" /> No (Full semester fee only)</span>
                    </td>
                  </tr>

                  <tr>
                    <td className="p-4.5 font-medium text-slate-900">Payment Convenience</td>
                    <td className="p-4.5 font-semibold text-emerald-700 bg-blue-50/30">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>JazzCash, Easypaisa, Bank, Card</span>
                      </div>
                    </td>
                    <td className="p-4.5 text-slate-500">USD Credit Cards Only (High FX fee)</td>
                    <td className="p-4.5 text-slate-500">Physical bank deposit / cash only</td>
                  </tr>

                  <tr>
                    <td className="p-4.5 font-medium text-slate-900">Doubt Clearing Turnaround</td>
                    <td className="p-4.5 font-semibold text-emerald-700 bg-blue-50/30">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Instant AI + Certified Tutor Escalation</span>
                      </div>
                    </td>
                    <td className="p-4.5 text-slate-500">Slow email response (24-48 hours)</td>
                    <td className="p-4.5 text-slate-500">Wait until next physical lecture</td>
                  </tr>

                  <tr>
                    <td className="p-4.5 font-medium text-slate-900">Study Flexibility</td>
                    <td className="p-4.5 font-semibold text-emerald-700 bg-blue-50/30">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>Self-Paced HD Video on Web & Mobile</span>
                      </div>
                    </td>
                    <td className="p-4.5 text-slate-500">Online self-paced</td>
                    <td className="p-4.5 text-slate-500">Rigid physical schedules & commute</td>
                  </tr>

                  <tr>
                    <td className="p-4.5 font-medium text-slate-900">Granular Curriculum</td>
                    <td className="p-4.5 font-semibold text-emerald-700 bg-blue-50/30">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span>44 Structured Sub-Courses</span>
                      </div>
                    </td>
                    <td className="p-4.5 text-slate-500">Broad section-level playlists</td>
                    <td className="p-4.5 text-slate-500">Course outlines dependent on teacher</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 7. TRANSPARENT PRICING SECTION */}
        <section id="pricing" className="py-20 bg-white border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100">
                Transparent Local Tuition
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
                Choose the Study Plan That Fits Your Budget
              </h2>
              <p className="text-slate-600 text-base">
                No hidden charges. No recurring credit card traps. Full access for 6 months.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
              {/* Option 1: Modular Sub-Course */}
              <div className="bg-[#F8FAFC] rounded-[20px] border border-slate-200 p-8 flex flex-col justify-between hover:border-slate-300 transition-all">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-slate-500 bg-slate-200/80 px-2.5 py-1 rounded-md uppercase">
                      Topic By Topic
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-slate-900">
                      Individual Sub-Course
                    </h3>
                    <p className="text-sm text-slate-600">
                      For students who already have a baseline and need to conquer specific weak chapters.
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-slate-900">Rs 2,500</span>
                    <span className="text-xs text-slate-500">/ single module</span>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Full access to chosen sub-course lessons</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Topic practice quizzes with score reviews</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>AI Doubt Resolution under every question</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>6 months access on web & mobile</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-slate-200">
                  <Link href="/store" className="w-full">
                    <Button
                      variant="outline"
                      className="w-full border-[#172554] text-[#172554] hover:bg-slate-100 font-semibold rounded-[10px] py-2.5"
                    >
                      Browse Available Modules
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Option 2: Complete Masterclass */}
              <div className="bg-white rounded-[20px] border-2 border-[#2563EB] p-8 flex flex-col justify-between shadow-xl relative">
                <div className="absolute -top-3.5 right-6 bg-[#2563EB] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  MOST POPULAR
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md uppercase border border-blue-100">
                      Full GRE Prep
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-slate-900">
                      Complete GRE Masterclass
                    </h3>
                    <p className="text-sm text-slate-600">
                      Comprehensive, end-to-end curriculum covering all 3 test sections from scratch.
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-4xl font-bold text-slate-900">Rs 24,500</span>
                    <span className="text-xs text-slate-500">/ full course</span>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5 font-medium text-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>All 44 Sub-Courses (Quant, Verbal, AWA)</span>
                    </li>
                    <li className="flex items-center gap-2.5 font-medium text-slate-900">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>2,500+ Practice questions & explanations</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Unlimited AI Doubts + 1-on-1 Faculty Escalation</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Gamified streak tracking & milestone badges</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Live weekend cohorts & replay library access</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-slate-100">
                  <Link href="/register" className="w-full">
                    <Button className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold rounded-[10px] py-2.5 shadow-md shadow-blue-600/20">
                      Enroll in Masterclass
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. INTERACTIVE FAQ SECTION */}
        <section id="faq" className="py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider border border-blue-100">
                Got Questions?
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 text-base">
                Everything you need to know about course access, local payments, and study methodology.
              </p>
            </div>

            <LandingFaq />
          </div>
        </section>

        {/* 9. FINAL HIGH-CONVERSION CTA */}
        <section className="py-20 bg-[#172554] text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-blue-300" />
              <span>Fall & Spring Admissions Prep Cohort Now Open</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight max-w-3xl mx-auto">
              Ready to Secure Your 325+ GRE Score?
            </h2>

            <p className="text-blue-100 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Create your account today to take your initial diagnostic assessment, review sample sub-courses, and begin your study path.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
              <Link href="/register">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#2563EB] hover:bg-blue-600 text-white font-semibold text-base px-8 py-3 rounded-[10px] shadow-lg shadow-blue-900/50"
                >
                  Create Free Account
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
              <Link href="/store">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-blue-300/40 text-white hover:bg-white/10 font-semibold text-base px-8 py-3 rounded-[10px]"
                >
                  Explore Course Catalog
                </Button>
              </Link>
            </div>

            <div className="text-xs text-blue-200/80 pt-4 flex flex-wrap items-center justify-center gap-4">
              <span>✓ No credit card required to sign up</span>
              <span>✓ Instant access to diagnostic quizzes</span>
              <span>✓ JazzCash & Easypaisa verified</span>
            </div>
          </div>
        </section>
      </main>

      {/* 10. ACADEMIC FOOTER */}
      <footer className="bg-slate-900 text-slate-400 text-sm border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-3 col-span-2 md:col-span-1">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="font-heading font-bold text-white text-base">GRE Tutoring</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pakistan's premier online preparation platform for graduate admissions. Modular, structured, and outcome-oriented.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-white text-sm">Platform</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="#curriculum" className="hover:text-white transition-colors">44 Sub-Courses</Link></li>
                <li><Link href="#diagnostic" className="hover:text-white transition-colors">Diagnostic Engine</Link></li>
                <li><Link href="/store" className="hover:text-white transition-colors">Course Store</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors">Student Dashboard</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-white text-sm">Legal & Policies</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-white text-sm">Supported Payments</h4>
              <p className="text-xs text-slate-400">
                JazzCash, Easypaisa, 1Link Bank Transfer, Visa, and Mastercard.
              </p>
              <div className="text-[11px] text-slate-500 pt-1">
                Questions? Email us at support@gretutoring.pk
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} GRE Tutoring SaaS. All rights reserved.</p>
            <p className="text-slate-500 text-center sm:text-right text-[11px]">
              GRE® is a registered trademark of Educational Testing Service (ETS). This product is not endorsed or approved by ETS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
