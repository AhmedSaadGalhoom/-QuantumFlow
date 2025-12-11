import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="fixed top-0 z-50 w-full border-b border-[#2b2839] bg-[#121118]/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 text-white">
            <div className="text-primary">
              <span className="material-symbols-outlined text-[32px]">
                all_inclusive
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">QuantumFlow</h2>
          </div>
          <div className="hidden lg:flex items-center gap-8">
            <a
              className="text-sm font-medium hover:text-primary transition-colors text-gray-300"
              href="#overview"
            >
              Overview
            </a>
            <a
              className="text-sm font-medium hover:text-primary transition-colors text-gray-300"
              href="#showcase"
            >
              Showcase
            </a>
            <a
              className="text-sm font-medium hover:text-primary transition-colors text-gray-300"
              href="#simulation"
            >
              Simulation
            </a>
            <a
              className="text-sm font-medium hover:text-primary transition-colors text-gray-300"
              href="#how-it-works"
            >
              How It Works
            </a>
            <a
              className="text-sm font-medium hover:text-primary transition-colors text-gray-300"
              href="#faq"
            >
              FAQ
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-all">
              Start Simulation
            </button>
            <button className="lg:hidden text-white">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>
      {/* <!-- Hero Section --> */}
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center pt-16">
        {/* <!-- Abstract animated background --> */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-classNameical/20 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div
            className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          ></div>
          <div
            className="absolute inset-0 bg-[url('https://placeholder.pics/svg/300/121118/4b2bee-f97316/grid')] opacity-10 bg-center"
            data-alt="Abstract subtle grid pattern background"
          ></div>
        </div>
        <div className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-8 px-6 py-20 text-center text-wrap">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></span>
            <span className="text-xs font-medium text-gray-300">
              System Online v2.4
            </span>
          </div>
          <h1 className="text-5xl font-black leading-tight tracking-tight text-white sm:text-7xl">
            Transform  
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                class Nameical Data
            </span>
            <br />
            into
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">
              Quantum Information
            </span>
          </h1>
          <p className="max-w-2xl text-lg text-gray-400 font-body leading-relaxed">
            Visualize the seamless conversion and processing of classNameical
            binary formats into complex quantum superposition states. Experience
            the future of data processing.
          </p>
          {/* <div className="flex flex-wrap items-center justify-center gap-4">
            <button className="flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-base font-bold text-white shadow-[0_0_20px_rgba(75,43,238,0.3)] hover:shadow-[0_0_30px_rgba(75,43,238,0.5)] hover:scale-105 transition-all">
              <span className="material-symbols-outlined mr-2">
                play_circle
              </span>
              Start Simulation
            </button>
            <button className="flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-8 text-base font-bold text-white hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined mr-2">movie</span>
              Watch Demo
            </button>
          </div> */}
          {/* <!-- Scroll Indicator --> */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
            <span className="material-symbols-outlined">
              keyboard_double_arrow_down
            </span>
          </div>
        </div>
      </div>
      {/* <!-- Quick Overview Section --> */}
      <div className="w-full bg-[#0a0a0e] py-24" id="overview">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Quick Overview
            </h2>
            <p className="mt-4 text-gray-400">
              The journey from binary bits to entangled qubits.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* <!-- Card 1: classNameical --> */}
            <div className="group relative rounded-2xl border border-orange-500/20 bg-surface-card p-8 transition-all hover:-translate-y-1 hover:border-orange-500/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">
                  database
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">
                classNameical Data
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-body">
                Input binary data streams represented as deterministic 0s and
                1s. The foundation of traditional computing.
              </p>
              <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-gray-800">
                <div className="h-full w-1/3 bg-gradient-to-r from-orange-600 to-orange-400"></div>
              </div>
            </div>
            {/* <!-- Card 2: Quantum Memory --> */}
            <div className="group relative rounded-2xl border border-purple-500/20 bg-surface-card p-8 transition-all hover:-translate-y-1 hover:border-purple-500/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">
                  memory
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">
                Quantum Memory
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-body">
                Data is mapped into superposition states. Information now exists
                in multiple states simultaneously.
              </p>
              <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-gray-800">
                <div className="h-full w-2/3 bg-gradient-to-r from-purple-600 to-purple-400"></div>
              </div>
            </div>
            {/* <!-- Card 3: Processing --> */}
            <div className="group relative rounded-2xl border border-primary/20 bg-surface-card p-8 transition-all hover:-translate-y-1 hover:border-primary/50 shadow-[0_0_30px_rgba(75,43,238,0.05)]">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-3xl">
                  science
                </span>
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">
                Quantum Processing
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-body">
                Entanglement and interference patterns compute solutions
                exponentially faster than classNameical counterparts.
              </p>
              <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-gray-800">
                <div className="h-full w-full bg-gradient-to-r from-blue-600 to-primary"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- classNameical Data Show02
      case --> */}
      <div
        className="w-full bg-[#050505] py-24 relative overflow-hidden"
        id="showcase"
      >
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-b from-primary/5 to-transparent rounded-bl-full pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                classNameical Data Showcase
              </h2>
              <p className="mt-2 text-gray-400">
                Real-world inputs ready for quantum conversion.
              </p>
            </div>
            <button className="text-primary hover:text-primary-dark font-bold text-sm flex items-center gap-1">
              View All Examples
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* <!-- Item 1: Images --> */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface-card hover:border-primary/50 hover:shadow-[0_0_20px_rgba(75,43,238,0.15)] transition-all duration-300 hover:scale-105">
              <div
                className="h-48 w-full bg-cover bg-center relative"
                data-alt="Abstract representation of an image file being scanned"
                style={{ backgroundImage: "url(./dataset.jpg)" }}
              >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all "></div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg text-white">
                  <span className="material-symbols-outlined text-xl">
                    image
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-white">Visual Data</h3>
                  <p className="mt-2 text-sm text-gray-400 font-body">
                    RGB arrays converted into qubit amplitudes.
                  </p>
                </div>
                <button className="mt-5 w-full rounded-lg bg-white/5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary hover:text-white transition-colors">
                  Try Example
                </button>
              </div>
            </div>
            {/* <!-- Item 2: Video --> */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface-card hover:border-primary/50 hover:shadow-[0_0_20px_rgba(75,43,238,0.15)] transition-all duration-300 hover:scale-105">
              <div
                className="h-48 w-full bg-cover bg-center relative"
                data-alt="Abstract representation of video frames"
                style={{ backgroundImage: "url(./bceeb63d.jpg)" }}
              >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all"></div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg text-white">
                  <span className="material-symbols-outlined text-xl">
                    movie
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Temporal Streams
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 font-body">
                    Frame-by-frame superposition analysis.
                  </p>
                </div>
                <button className="mt-5 w-full rounded-lg bg-white/5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary hover:text-white transition-colors">
                  Try Example
                </button>
              </div>
            </div>
            {/* <!-- Item 3: Sensory --> */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface-card hover:border-primary/50 hover:shadow-[0_0_20px_rgba(75,43,238,0.15)] transition-all duration-300 hover:scale-105">
              <div
                className="h-48 w-full bg-cover bg-center relative"
                data-alt="Abstract waveform visualization"
                style={{ backgroundImage: "url(./TextDataset.jpg)" }}
              >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all"></div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg text-white">
                  <span className="material-symbols-outlined text-xl">
                    sensors
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Sensory Input
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 font-body">
                    Noisy sensor data cleaned via quantum entanglement.
                  </p>
                </div>
                <button className="mt-5 w-full rounded-lg bg-white/5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary hover:text-white transition-colors">
                  Try Example
                </button>
              </div>
            </div>
            {/* <!-- Item 4: Text --> */}
            <div className="group flex flex-col overflow-hidden rounded-xl border border-white/5 bg-surface-card hover:border-primary/50 hover:shadow-[0_0_20px_rgba(75,43,238,0.15)] transition-all duration-300 hover:scale-105">
              <div
                className="h-48 w-full bg-cover bg-center relative"
                data-alt="Matrix style code rain background"
                style={{ backgroundImage: "url(./dataset.jpg)" }}
              >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all"></div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm p-2 rounded-lg text-white">
                  <span className="material-symbols-outlined text-xl">
                    description
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Structured Text
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 font-body">
                    NLP processing using high-dimensional Hilbert spaces.
                  </p>
                </div>
                <button className="mt-5 w-full rounded-lg bg-white/5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-primary hover:text-white transition-colors">
                  Try Example
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Interactive Simulation --> */}
      <div className="w-full bg-[#0a0a0e] py-24" id="simulation">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-bold text-white sm:text-4xl">
            Interactive Simulation
          </h2>
          {/* <!-- Simulation UI Container --> */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121118] shadow-2xl">
            {/* <!-- Toolbar --> */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18171f] px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                <span className="h-3 w-3 rounded-full bg-green-500"></span>
              </div>
              <div className="text-sm font-mono text-gray-400">
                SESSION_ID: QX-9921
              </div>
            </div>
            {/* <!-- Sim Area --> */}
            <div className="flex flex-col lg:flex-row h-[500px]">
              {/* <!-- Left: Input (classNameical) --> */}
              <div className="flex w-full lg:w-1/4 flex-col border-b lg:border-b-0 lg:border-r border-white/10 bg-[#0f0f13] p-6 relative">
                {/* <!-- Orange Gradient Accents --> */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-transparent"></div>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-orange-500">
                  Input Source
                </h4>
                <div className="flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-700 bg-white/5 p-6 text-center transition-colors hover:border-orange-500/50 hover:bg-orange-500/5 cursor-pointer">
                  <span className="material-symbols-outlined mb-2 text-4xl text-gray-500">
                    drag_indicator
                  </span>
                  <p className="text-sm font-medium text-gray-300">
                    Drag classNameical Data
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    or click to upload
                  </p>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-lg bg-surface-card p-3 border border-white/5">
                    <span className="material-symbols-outlined text-orange-400">
                      image
                    </span>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-white">
                        sample_dataset.jpg
                      </div>
                      <div className="text-[10px] text-gray-500">
                        2.4 MB • Ready
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg bg-surface-card p-3 border border-white/5 opacity-50">
                    <span className="material-symbols-outlined text-orange-400">
                      description
                    </span>
                    <div className="flex-1">
                      <div className="text-xs font-bold text-white">
                        research_notes.txt
                      </div>
                      <div className="text-[10px] text-gray-500">
                        12 KB • Queued
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Center: Viz (Transition) --> */}
              <div
                className="flex-1 relative flex flex-col items-center justify-center bg-[url('https://placeholder.pics/svg/800x500/050505/111111/grid')] bg-center"
                data-alt="Dark grid background for simulation area"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f13] via-transparent to-[#0f0f13] pointer-events-none"></div>
                {/* <!-- Animated flow representation --> */}
                <div className="relative w-3/4 h-24 flex items-center">
                  {/* <!-- Line --> */}
                  <div className="absolute w-full h-1 bg-gray-800"></div>
                  {/* <!-- Progress --> */}
                  <div className="absolute w-1/2 h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-primary shadow-[0_0_15px_rgba(75,43,238,0.8)]"></div>
                  {/* <!-- Node 1 --> */}
                  <div className="absolute left-0 h-4 w-4 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)] z-10"></div>
                  {/* <!-- Node 2 (Active) --> */}
                  <div className="absolute left-1/2 -translate-x-1/2 h-8 w-8 rounded-full border-4 border-[#0a0a0e] bg-white shadow-[0_0_20px_rgba(255,255,255,0.5)] z-20 flex items-center justify-center animate-pulse">
                    <span className="h-2 w-2 rounded-full bg-primary"></span>
                  </div>
                  {/* <!-- Node 3 --> */}
                  <div className="absolute right-0 h-4 w-4 rounded-full bg-gray-700 z-10"></div>
                </div>
                <div className="mt-8 flex gap-4">
                  <button className="flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-bold text-white hover:bg-primary-dark">
                    <span className="material-symbols-outlined text-lg">
                      play_arrow
                    </span>
                    Run Simulation
                  </button>
                  <div className="flex items-center gap-2 rounded-full bg-surface-card px-4 py-2 border border-white/10">
                    <span className="material-symbols-outlined text-gray-400 text-lg">
                      speed
                    </span>
                    <div className="h-1 w-20 bg-gray-700 rounded-full">
                      <div className="h-full w-2/3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              {/* <!-- Right: Output (Quantum) --> */}
              <div className="flex w-full lg:w-1/4 flex-col border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0f0f13] p-6 relative">
                {/* <!-- Purple Gradient Accents --> */}
                <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-l from-primary to-transparent"></div>
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-primary">
                  Quantum State
                </h4>
                <div className="space-y-4">
                  <div className="rounded-lg bg-surface-card p-4 border border-primary/20">
                    <div className="flex justify-between text-xs text-gray-400 mb-2">
                      <span>Coherence</span>
                      <span className="text-white">98.2%</span>
                    </div>
                    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full w-[98%] bg-primary"></div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface-card p-4 border border-primary/20">
                    <div className="flex justify-between text-xs text-gray-400 mb-2">
                      <span>Entanglement</span>
                      <span className="text-white">High</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      <div className="h-8 rounded bg-primary/20 animate-pulse"></div>
                      <div
                        className="h-8 rounded bg-primary/40 animate-pulse"
                        style={{ animationDelay: "100ms" }}
                      ></div>
                      <div
                        className="h-8 rounded bg-primary/60 animate-pulse"
                        style={{ animationDelay: "200ms" }}
                      ></div>
                      <div
                        className="h-8 rounded bg-primary/80 animate-pulse"
                        style={{ animationDelay: "300ms" }}
                      ></div>
                      <div
                        className="h-8 rounded bg-primary animate-pulse"
                        style={{ animationDelay: "400ms" }}
                      ></div>
                    </div>
                  </div>
                  <div className="mt-auto pt-6">
                    <div className="font-mono text-xs text-primary bg-primary/10 p-3 rounded border border-primary/20 break-all">
                      |ψ⟩ = α|0⟩ + β|1⟩
                      <br />
                      0.707|00⟩ + 0.707|11⟩
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- How It Works --> */}
      <div className="w-full bg-[#050505] py-24" id="how-it-works">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-16 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* <!-- Connecting Line (Desktop) --> */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500/30 via-purple-500/30 to-primary/30 -z-10"></div>
            {/* <!-- Step 1 --> */}
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#121118] border-2 border-orange-500 mb-6 shadow-[0_0_20px_rgba(249,115,22,0.3)]">
                <span className="material-symbols-outlined text-4xl text-orange-500">
                  upload_file
                </span>
                <div className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Choose Data</h3>
              <p className="mt-2 text-sm text-gray-400">
                Upload your classNameical dataset (images, text, or arrays).
              </p>
            </div>
            {/* <!-- Step 2 --> */}
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#121118] border-2 border-purple-500 mb-6 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                <span className="material-symbols-outlined text-4xl text-purple-500">
                  transform
                </span>
                <div className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">See Conversion</h3>
              <p className="mt-2 text-sm text-gray-400">
                Watch the algorithm map bits to qubits in real-time.
              </p>
            </div>
            {/* <!-- Step 3 --> */}
            <div className="flex flex-col items-center text-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#121118] border-2 border-primary mb-6 shadow-[0_0_20px_rgba(75,43,238,0.3)]">
                <span className="material-symbols-outlined text-4xl text-primary">
                  download_done
                </span>
                <div className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-primary flex items-center justify-center font-bold text-white">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">Get Results</h3>
              <p className="mt-2 text-sm text-gray-400">
                Analyze the quantum state output or export the data.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- Use Cases & Stats --> */}
      <div className="w-full bg-[#0a0a0e] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* <!-- Use Cases --> */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Use Cases</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-surface-card p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                  <span className="material-symbols-outlined text-blue-400 mb-2">
                    school
                  </span>
                  <h4 className="font-bold text-white">Education</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Teaching quantum mechanics visually.
                  </p>
                </div>
                <div className="bg-surface-card p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                  <span className="material-symbols-outlined text-purple-400 mb-2">
                    science
                  </span>
                  <h4 className="font-bold text-white">Research</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Prototyping quantum algorithms.
                  </p>
                </div>
                <div className="bg-surface-card p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                  <span className="material-symbols-outlined text-green-400 mb-2">
                    developer_board
                  </span>
                  <h4 className="font-bold text-white">Development</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Debugging hybrid systems.
                  </p>
                </div>
                <div className="bg-surface-card p-5 rounded-xl border border-white/5 hover:border-white/20 transition-colors">
                  <span className="material-symbols-outlined text-pink-400 mb-2">
                    sports_esports
                  </span>
                  <h4 className="font-bold text-white">Entertainment</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Visualizing complex sci-fi concepts.
                  </p>
                </div>
              </div>
            </div>
            {/* <!-- Stats --> */}
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-white mb-8">
                Live Metrics
              </h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-400">Qubits Simulated</span>
                  <span className="text-3xl font-mono font-bold text-primary">
                    1,024+
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-400">Data Processed</span>
                  <span className="text-3xl font-mono font-bold text-primary">
                    50 TB
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-400">Active Researchers</span>
                  <span className="text-3xl font-mono font-bold text-primary">
                    8,500
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <!-- FAQ --> */}
      <div className="w-full bg-[#050505] py-24" id="faq">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <details className="group rounded-xl bg-surface-card p-6 open:bg-surface-card/80">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-white">
                <span>Do I need a quantum computer to use this?</span>
                <span className="transition group-open:rotate-180">
                  <span className="material-symbols-outlined">expand_more</span>
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-gray-400 font-body">
                No! This is a simulator that runs in your browser. It visualizes
                how quantum computers would process the data using advanced
                classNameical algorithms to approximate the results.
              </p>
            </details>
            <details className="group rounded-xl bg-surface-card p-6 open:bg-surface-card/80">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-white">
                <span>Can I export the quantum states?</span>
                <span className="transition group-open:rotate-180">
                  <span className="material-symbols-outlined">expand_more</span>
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-gray-400 font-body">
                Yes, you can export the state vectors and probability amplitudes
                in standard formats like JSON or QASM for use in other quantum
                programming frameworks.
              </p>
            </details>
            <details className="group rounded-xl bg-surface-card p-6 open:bg-surface-card/80">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-white">
                <span>Is this tool free for education?</span>
                <span className="transition group-open:rotate-180">
                  <span className="material-symbols-outlined">expand_more</span>
                </span>
              </summary>
              <p className="group-open:animate-fadeIn mt-3 text-gray-400 font-body">
                Absolutely. We offer a free tier specifically designed for
                students and educators to learn about quantum data encoding
                without any cost.
              </p>
            </details>
          </div>
        </div>
      </div>
      {/* <!-- CTA Section --> */}
      <div className="relative w-full overflow-hidden bg-[#0a0a0e] py-24">
        <div className="absolute inset-0 bg-hero-glow opacity-10 blur-[100px]"></div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Quantize Your Data?
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Join thousands of researchers and developers simulating the future
            today.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
            <input
              className="flex-1 rounded-lg border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-primary focus:ring-primary"
              placeholder="Enter your email"
              type="email"
            />
            <button
              className="rounded-lg bg-primary px-6 py-3 font-bold text-white shadow-lg hover:bg-primary-dark transition-colors whitespace-nowrap"
              type="submit"
            >
              Get Started for Free
            </button>
          </form>
          <a
            className="text-sm text-gray-500 hover:text-white underline decoration-gray-700 underline-offset-4"
            href="#"
          >
            Continue as Guest
          </a>
        </div>
      </div>
      {/* <!-- Footer --> */}
      <footer className="border-t border-white/10 bg-[#050505] pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 text-white mb-4">
                <span className="material-symbols-outlined text-primary">
                  all_inclusive
                </span>
                <span className="text-lg font-bold">QuantumFlow</span>
              </div>
              <p className="text-sm text-gray-500">
                Bridging the gap between classNameical data and quantum
                potential.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Product
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a className="hover:text-primary" href="#">
                    Features
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary" href="#">
                    Simulator
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary" href="#">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Resources
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a className="hover:text-primary" href="#">
                    Documentation
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary" href="#">
                    API Reference
                  </a>
                </li>
                <li>
                  <a className="hover:text-primary" href="#">
                    Community
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">
                Social
              </h3>
              <div className="flex gap-4">
                <a className="text-gray-400 hover:text-white" href="#">
                  <span className="sr-only">Twitter</span>
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
                <a className="text-gray-400 hover:text-white" href="#">
                  <span className="sr-only">GitHub</span>
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      clip-rule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      fill-rule="evenodd"
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600">
              © 2023 QuantumFlow Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a className="text-xs text-gray-600 hover:text-gray-400" href="#">
                Privacy Policy
              </a>
              <a className="text-xs text-gray-600 hover:text-gray-400" href="#">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
