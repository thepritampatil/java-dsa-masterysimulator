import React, { useState, useMemo, useEffect } from "react";
import {
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Circle,
  BookOpen,
  Code2,
  Trophy,
  Zap,
  Layers,
  Search,
  Layout,
  Target,
} from "lucide-react";

const App = () => {
  const [activeLevel, setActiveLevel] = useState(0);
  const [expandedChapters, setExpandedChapters] = useState({});
  const [completedItems, setCompletedItems] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState("");

  const roadmapData = [
    {
      level: "Level 1: Java Programming",
      description: "Foundational syntax and logic building.",
      color: "blue",
      chapters: [
        {
          title: "Flowcharts & Pseudocode",
          subtopics: [
            "Problem Solving Logic",
            "Decision Blocks",
            "Looping Constructs",
            "Standard Symbols",
          ],
          patterns: ["Logic Branching", "Iteration Flow"],
        },
        {
          title: "Variables & Data Types",
          subtopics: [
            "Primitive Types (int, double, char)",
            "Non-Primitive Types",
            "Type Casting",
            "Input/Output (Scanner class)",
          ],
          patterns: ["Data Normalization", "Input Sanitization"],
        },
        {
          title: "Operators",
          subtopics: [
            "Arithmetic Operators",
            "Relational Operators",
            "Logical Operators",
            "Bitwise Operators",
            "Assignment Operators",
          ],
          patterns: ["Bit Manipulation Basics", "Short-circuit Logic"],
        },
        {
          title: "Conditional Statements",
          subtopics: [
            "If-Else Blocks",
            "Else-If Ladders",
            "Switch Statements",
            "Ternary Operator",
          ],
          patterns: ["Conditional Routing", "State Switching"],
        },
        {
          title: "Loops (Flow Control)",
          subtopics: [
            "While Loops",
            "For Loops",
            "Do-While Loops",
            "Break & Continue Statements",
          ],
          patterns: ["Iterative Traversal", "Nested Looping"],
        },
        {
          title: "Patterns",
          subtopics: [
            "Nested Loop Logic",
            "Coordinate-based printing",
            "Character patterns",
          ],
          patterns: [
            "Symmetry Pattern",
            "Inverted Pyramid",
            "Hollow Shape Logic",
          ],
        },
        {
          title: "Functions & Scope",
          subtopics: [
            "Method Declaration",
            "Parameters & Return Types",
            "Call by Value vs Reference",
            "Method Overloading",
          ],
          patterns: ["Modularization", "Scope Isolation"],
        },
      ],
    },
    {
      level: "Level 2: Core DSA",
      description: "The heart of technical interviews and problem solving.",
      color: "emerald",
      chapters: [
        {
          title: "Arrays & 2D Arrays",
          subtopics: [
            "Array traversal",
            "Insert / delete operations",
            "Prefix sum",
            "Subarray problems",
            "Maximum / minimum subarray",
            "2D matrix traversal",
            "Row-wise / column-wise traversal",
            "Spiral matrix",
            "Diagonal traversal",
          ],
          patterns: [
            "Two Pointer",
            "Sliding Window",
            "Prefix Sum",
            "Kadane’s Algorithm",
            "Matrix Traversal",
            "Spiral Matrix",
            "Merge Intervals",
            "Binary Search on Array",
          ],
        },
        {
          title: "Sorting Algorithms",
          subtopics: [
            "Bubble sort",
            "Selection sort",
            "Insertion sort",
            "Merge sort",
            "Quick sort",
            "Counting sort",
            "Radix sort",
            "Stability of sorting",
            "Time complexity comparison",
          ],
          patterns: [
            "Comparison sorting pattern",
            "Divide & Conquer sorting",
            "Partition pattern",
            "Counting / Non-comparison sorting",
          ],
        },
        {
          title: "Strings",
          subtopics: [
            "String operations",
            "Character frequency",
            "Palindrome checking",
            "String comparison",
            "Substring problems",
            "StringBuilder / mutable strings",
            "Pattern searching basics",
          ],
          patterns: [
            "Sliding Window (longest substring)",
            "Two Pointer (reverse, palindrome)",
            "Frequency Hashing",
            "Pattern Matching (basic)",
            "Anagram pattern",
          ],
        },
        {
          title: "Pointers (Interview focused)",
          subtopics: [
            "Two pointer technique",
            "Fast & slow pointer",
            "Pointer swapping logic",
            "Sliding window pointer usage",
          ],
          patterns: ["Slow-Fast Pointer Cycle", "Boundary Convergence"],
        },
        {
          title: "Collections Framework",
          subtopics: [
            "List interface (ArrayList, LinkedList)",
            "Set interface (HashSet, TreeSet)",
            "Map interface (HashMap, TreeMap)",
            "Queue interface",
            "Iterator usage",
            "Comparable vs Comparator",
          ],
          patterns: ["Collection Utility Pattern", "Custom Object Sorting"],
        },
        {
          title: "Time & Space Complexity",
          subtopics: [
            "Big-O notation",
            "Best / worst / average case",
            "Space complexity basics",
            "Recursion complexity",
            "Logarithmic complexity understanding",
          ],
          patterns: ["Asymptotic Analysis", "Complexity Trade-offs"],
        },
        {
          title: "Recursion & Backtracking",
          subtopics: [
            "Base case and recursive case",
            "Recursion tree",
            "Backtracking concept",
            "Subsets generation",
            "Permutations generation",
            "Combination problems",
            "N-Queens",
          ],
          patterns: [
            "Pick / Not Pick pattern",
            "Subset generation",
            "Permutation generation",
            "Combination Sum pattern",
            "N-Queens pattern",
          ],
        },
        {
          title: "Divide & Conquer",
          subtopics: [
            "Divide → solve → merge concept",
            "Merge sort",
            "Quick sort",
            "Binary search",
            "Power calculation problems",
          ],
          patterns: [
            "Split → Solve → Merge pattern",
            "Binary Search pattern",
            "Merge Sort pattern",
            "Quick Sort partition pattern",
          ],
        },
        {
          title: "Object Oriented Programming",
          subtopics: [
            "Classes & objects",
            "Constructors",
            "Encapsulation",
            "Inheritance",
            "Polymorphism",
            "Abstraction",
            "Method overriding / overloading",
          ],
          patterns: [
            "Encapsulation usage pattern",
            "Inheritance design pattern",
            "Polymorphism implementation",
            "Abstraction modeling",
          ],
        },
        {
          title: "Linked Lists",
          subtopics: [
            "Singly linked list",
            "Doubly linked list",
            "Insert / delete operations",
            "Reverse linked list",
            "Detect cycle",
            "Merge lists",
          ],
          patterns: [
            "Fast & Slow pointer",
            "Reverse Linked List",
            "Cycle detection",
            "Merge two lists",
            "Dummy node technique",
          ],
        },
        {
          title: "Stacks & Queues",
          subtopics: [
            "Stack implementation",
            "Queue implementation",
            "Circular queue",
            "Deque",
            "Applications (parentheses, evaluation)",
            "Monotonic stack basics",
          ],
          patterns: [
            "Monotonic Stack",
            "Next Greater Element",
            "Parentheses validation",
            "Sliding Window Maximum",
            "BFS Queue pattern",
          ],
        },
        {
          title: "Binary Trees",
          subtopics: [
            "Tree terminology",
            "Traversals (pre, in, post)",
            "Level order traversal",
            "Height / depth calculation",
            "Path problems",
            "Diameter of tree",
          ],
          patterns: [
            "DFS traversal (pre/in/post)",
            "BFS level order",
            "Height / Depth pattern",
            "Path Sum pattern",
            "Diameter pattern",
          ],
        },
        {
          title: "Binary Search Trees",
          subtopics: [
            "BST properties",
            "Insert / search / delete",
            "Validate BST",
            "Lowest common ancestor",
            "Kth smallest / largest",
          ],
          patterns: [
            "BST validation",
            "Kth smallest/largest",
            "Insert/Delete pattern",
            "Range query pattern",
          ],
        },
      ],
    },
    {
      level: "Level 3: Advanced DSA",
      description: "Complex optimization and algorithmic mastery.",
      color: "purple",
      chapters: [
        {
          title: "Heaps (Priority Queue)",
          subtopics: [
            "Min heap / Max heap",
            "Heap insertion / deletion",
            "Heapify",
            "Heap sort",
            "Top K problems",
            "Priority queue usage",
          ],
          patterns: [
            "Top K elements",
            "Merge K sorted lists",
            "Heap sorting",
            "Running median pattern",
          ],
        },
        {
          title: "HashMaps & HashSets",
          subtopics: [
            "Hashing concept",
            "Collision handling",
            "Frequency counting",
            "Pair sum problems",
            "Prefix sum hashmap usage",
          ],
          patterns: [
            "Frequency count",
            "Prefix sum + hashmap",
            "Pair sum problems",
            "Distinct elements window",
          ],
        },
        {
          title: "Tries",
          subtopics: [
            "Trie node structure",
            "Insert word",
            "Search word",
            "Prefix search",
            "Word dictionary problems",
          ],
          patterns: [
            "Prefix search",
            "Word dictionary search",
            "Auto-complete pattern",
            "Bitwise trie (advanced)",
          ],
        },
        {
          title: "Graphs",
          subtopics: [
            "Graph representation",
            "BFS",
            "DFS",
            "Cycle detection",
            "Topological sorting",
            "Shortest path algorithms",
            "Minimum spanning tree",
          ],
          patterns: [
            "BFS traversal",
            "DFS traversal",
            "Cycle detection",
            "Topological sort",
            "Shortest path (Dijkstra)",
            "Union Find pattern",
          ],
        },
        {
          title: "Greedy Algorithms",
          subtopics: [
            "Greedy choice property",
            "Activity selection",
            "Interval scheduling",
            "Fractional knapsack",
            "Minimum coins",
          ],
          patterns: [
            "Activity selection",
            "Interval scheduling",
            "Minimum coins",
            "Fractional knapsack",
          ],
        },
        {
          title: "Dynamic Programming",
          subtopics: [
            "Memoization",
            "Tabulation",
            "Fibonacci DP",
            "Knapsack problems",
            "Longest common subsequence",
            "LIS",
            "Grid DP",
            "Partition DP",
          ],
          patterns: [
            "Fibonacci DP",
            "0/1 Knapsack",
            "Unbounded Knapsack",
            "LCS pattern",
            "LIS pattern",
            "Grid DP",
            "Partition DP",
          ],
        },
        {
          title: "Segment Trees",
          subtopics: [
            "Segment tree construction",
            "Range sum query",
            "Range minimum query",
            "Range updates",
            "Lazy propagation",
          ],
          patterns: [
            "Range sum query",
            "Range minimum query",
            "Lazy propagation",
            "Range update pattern",
          ],
        },
      ],
    },
  ];

  // Helper to count items
  const countAllItems = () => {
    let total = 0;
    roadmapData.forEach((lvl) => {
      lvl.chapters.forEach((chap) => {
        total += chap.subtopics.length + chap.patterns.length;
      });
    });
    return total;
  };

  const totalItemsCount = useMemo(() => countAllItems(), []);
  const progress = (completedItems.size / totalItemsCount) * 100;

  const toggleChapter = (chapterTitle) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterTitle]: !prev[chapterTitle],
    }));
  };

  const toggleItem = (itemKey) => {
    const newSet = new Set(completedItems);
    if (newSet.has(itemKey)) {
      newSet.delete(itemKey);
    } else {
      newSet.add(itemKey);
    }
    setCompletedItems(newSet);
  };

  const filteredChapters = useMemo(() => {
    const chapters = roadmapData[activeLevel].chapters;
    if (!searchTerm) return chapters;

    return chapters.filter(
      (chap) =>
        chap.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chap.subtopics.some((s) =>
          s.toLowerCase().includes(searchTerm.toLowerCase()),
        ) ||
        chap.patterns.some((p) =>
          p.toLowerCase().includes(searchTerm.toLowerCase()),
        ),
    );
  }, [activeLevel, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <Code2 size={28} />
              </div>
              Java DSA Roadmap <span className="text-blue-600">Simulator</span>
            </h1>
            <p className="text-slate-500 font-medium">
              Curated curriculum for competitive programming and tech
              interviews.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 min-w-[240px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trophy className="text-yellow-500" size={18} />
                <span className="text-sm font-bold text-slate-700">
                  Total Progress
                </span>
              </div>
              <span className="text-lg font-black text-blue-600">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-slate-400 mt-3 font-medium flex justify-between">
              <span>{completedItems.size} Topics mastered</span>
              <span>{totalItemsCount} Total</span>
            </p>
          </div>
        </div>

        {/* Level Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {roadmapData.map((lvl, index) => (
            <button
              key={index}
              onClick={() => setActiveLevel(index)}
              className={`relative overflow-hidden group p-5 rounded-2xl border-2 transition-all duration-200 ${
                activeLevel === index
                  ? `border-${lvl.color}-500 bg-white shadow-lg shadow-${lvl.color}-100 ring-4 ring-${lvl.color}-50`
                  : "border-white bg-white hover:border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-start justify-between relative z-10">
                <div className="space-y-1">
                  <div
                    className={`text-[10px] font-bold uppercase tracking-widest text-${lvl.color}-600 bg-${lvl.color}-50 px-2 py-0.5 rounded-full inline-block`}
                  >
                    Stage {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 leading-tight">
                    {lvl.level}
                  </h3>
                </div>
                <Layers
                  className={`w-5 h-5 ${activeLevel === index ? `text-${lvl.color}-600` : "text-slate-300"}`}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2 line-clamp-1 group-hover:line-clamp-none transition-all">
                {lvl.description}
              </p>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search for subtopics, patterns (e.g., 'Sliding Window', 'N-Queens')..."
            className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Roadmap List */}
        <div className="space-y-4">
          {filteredChapters.map((chapter) => (
            <div
              key={chapter.title}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleChapter(chapter.title)}
                className="w-full flex items-center justify-between p-5 md:p-6 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-xl bg-${roadmapData[activeLevel].color}-50 text-${roadmapData[activeLevel].color}-600`}
                  >
                    <BookOpen size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-bold text-slate-800">
                      {chapter.title}
                    </h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                        <Layout size={12} /> {chapter.subtopics.length}{" "}
                        Subtopics
                      </span>
                      <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                        <Target size={12} /> {chapter.patterns.length} Patterns
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden md:block">
                    {(() => {
                      const completed = chapter.subtopics
                        .concat(chapter.patterns)
                        .filter((i) =>
                          completedItems.has(`${chapter.title}-${i}`),
                        ).length;
                      const total =
                        chapter.subtopics.length + chapter.patterns.length;
                      return (
                        <div className="text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                          {completed}/{total} Done
                        </div>
                      );
                    })()}
                  </div>
                  {expandedChapters[chapter.title] ? (
                    <ChevronDown className="text-slate-400" />
                  ) : (
                    <ChevronRight className="text-slate-400" />
                  )}
                </div>
              </button>

              {expandedChapters[chapter.title] && (
                <div className="border-t border-slate-100 p-6 bg-slate-50/30">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Subtopics Section */}
                    <div>
                      <h5 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                        <Layout size={14} /> Subtopics
                      </h5>
                      <div className="grid grid-cols-1 gap-2">
                        {chapter.subtopics.map((item) => (
                          <div
                            key={item}
                            onClick={() =>
                              toggleItem(`${chapter.title}-${item}`)
                            }
                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer group ${
                              completedItems.has(`${chapter.title}-${item}`)
                                ? "bg-green-50/50 border-green-200"
                                : "bg-white border-slate-100 hover:border-slate-300"
                            }`}
                          >
                            {completedItems.has(`${chapter.title}-${item}`) ? (
                              <CheckCircle2
                                className="text-green-500 shrink-0"
                                size={18}
                              />
                            ) : (
                              <Circle
                                className="text-slate-300 group-hover:text-slate-400 shrink-0"
                                size={18}
                              />
                            )}
                            <span
                              className={`text-sm ${completedItems.has(`${chapter.title}-${item}`) ? "text-green-700 font-medium" : "text-slate-600"}`}
                            >
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Patterns Section */}
                    <div>
                      <h5 className="text-[10px] font-black uppercase tracking-widest text-blue-500 mb-4 flex items-center gap-2">
                        <Target size={14} /> Problem Patterns
                      </h5>
                      <div className="grid grid-cols-1 gap-2">
                        {chapter.patterns.map((item) => (
                          <div
                            key={item}
                            onClick={() =>
                              toggleItem(`${chapter.title}-${item}`)
                            }
                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer group ${
                              completedItems.has(`${chapter.title}-${item}`)
                                ? "bg-blue-50 border-blue-200"
                                : "bg-white border-slate-200 border-dashed hover:border-blue-300"
                            }`}
                          >
                            {completedItems.has(`${chapter.title}-${item}`) ? (
                              <CheckCircle2
                                className="text-blue-500 shrink-0"
                                size={18}
                              />
                            ) : (
                              <Zap
                                className="text-slate-300 group-hover:text-blue-400 shrink-0"
                                size={18}
                              />
                            )}
                            <span
                              className={`text-sm ${completedItems.has(`${chapter.title}-${item}`) ? "text-blue-700 font-bold" : "text-slate-700"}`}
                            >
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend / Tips */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
              <Zap className="text-yellow-400" /> Mastery Checklist
            </h3>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-[10px] font-bold mt-0.5">
                  1
                </div>
                <span>
                  Read the theoretical <b>Subtopics</b> to understand the "How".
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-[10px] font-bold mt-0.5">
                  2
                </div>
                <span>
                  Master the <b>Problem Patterns</b> to understand the "When"
                  (Interview focus).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-[10px] font-bold mt-0.5">
                  3
                </div>
                <span>
                  Aim for Level 2 completion for General SDE roles, and Level 3
                  for Tier-1 Product companies.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm flex flex-col justify-center">
            <h3 className="text-xl font-bold text-slate-800 mb-2">
              Ready for a Mock Interview?
            </h3>
            <p className="text-slate-500 text-sm mb-6">
              Once you reach 70% progress in Level 2, you are ready to start
              solving LeetCode Mediums.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                #LeetCode
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                #JavaCollections
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                #BigO
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold">
                #MAANG
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind Color Safelist */}
      <div className="hidden">
        <div className="border-blue-500 bg-blue-50 text-blue-600 shadow-blue-100 ring-blue-50 bg-blue-100"></div>
        <div className="border-emerald-500 bg-emerald-50 text-emerald-600 shadow-emerald-100 ring-emerald-50 bg-emerald-100"></div>
        <div className="border-purple-500 bg-purple-50 text-purple-600 shadow-purple-100 ring-purple-50 bg-purple-100"></div>
      </div>
    </div>
  );
};

export default App;
