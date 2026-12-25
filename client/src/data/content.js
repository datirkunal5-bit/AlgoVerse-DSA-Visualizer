export const GITHUB_REPO_URL = 'https://github.com/datirkunal5-bit/AlgoVerse-DSA-Visualizer'

export const VISUALIZER_LINKS = [
  {
    to: '/sorting',
    label: 'Sorting',
    phase: 'Phase 3',
    description: 'Bubble, Selection, Insertion, Merge, Quick, and Heap sort.',
    icon: 'BarChart3',
  },
  {
    to: '/searching',
    label: 'Searching',
    phase: 'Phase 4',
    description: 'Linear and Binary search with step-by-step index tracking.',
    icon: 'Search',
  },
  {
    to: '/data-structures',
    label: 'Data Structures',
    phase: 'Phase 5',
    description: 'Interactive Stack, Queue, Linked List, and Binary Search Tree.',
    icon: 'Network',
  },
  {
    to: '/graphs',
    label: 'Graphs',
    phase: 'Phase 5',
    description: 'Shortest paths and traversals with BFS, DFS, and Dijkstra.',
    icon: 'GitBranch',
  },
]

export const LEARNING_LINKS = [
  {
    to: '/lessons',
    label: 'Lessons',
    phase: 'Phase 8',
    description: 'Concise guides with pseudocode, Java & JavaScript code, and MCQs.',
    icon: 'BookOpen',
  },
  {
    to: '/practice',
    label: 'Practice',
    phase: 'Phase 8',
    description: 'Organize and track LeetCode problems by topic and difficulty.',
    icon: 'CheckSquare',
  },
  {
    to: '/dashboard',
    label: 'Dashboard',
    phase: 'Phase 8',
    description: 'Review learning streaks, completed lessons, and progress charts.',
    icon: 'LayoutDashboard',
  },
]

export const FEATURE_MODULES = [
  {
    to: '/sorting',
    title: 'Sorting Visualizer',
    phase: 'Phase 3',
    icon: 'BarChart3',
    accent: 'sky',
    summary:
      'Watch comparisons, swaps, partitions, and merges unfold in real time with adjustable speed and array controls.',
    items: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort', 'Heap Sort'],
  },
  {
    to: '/searching',
    title: 'Searching Visualizer',
    phase: 'Phase 4',
    icon: 'Search',
    accent: 'indigo',
    summary:
      'Compare sequential scans with divide-and-conquer binary search using live low, mid, and high pointers.',
    items: ['Linear Search', 'Binary Search', 'Sorted vs Unsorted', 'Comparison Counter'],
  },
  {
    to: '/data-structures',
    title: 'Data Structures',
    phase: 'Phase 5',
    icon: 'Network',
    accent: 'emerald',
    summary:
      'Insert, delete, push, pop, and traverse core linear and tree structures with clear pointer animations.',
    items: ['Stack', 'Queue', 'Linked List', 'Binary Search Tree', 'Graph'],
  },
  {
    to: '/graphs',
    title: 'Graph Algorithms',
    phase: 'Phase 5',
    icon: 'GitBranch',
    accent: 'amber',
    summary:
      'Explore weighted and unweighted graphs, frontier queues, visited sets, and shortest-path relaxation.',
    items: ['Breadth-First Search', 'Depth-First Search', "Dijkstra's Algorithm", 'Interactive Grid'],
  },
  {
    to: '/lessons',
    title: 'Guided Lessons',
    phase: 'Phase 8',
    icon: 'BookOpen',
    accent: 'rose',
    summary:
      'Bridge visual intuition to interview code with structured notes, dual-language examples, and quick quizzes.',
    items: ['Pseudocode', 'Java Examples', 'JavaScript Examples', 'MCQ Checkpoints'],
  },
  {
    to: '/practice',
    title: 'Practice Tracker',
    phase: 'Phase 8',
    icon: 'CheckSquare',
    accent: 'violet',
    summary:
      'Track LeetCode problems alongside each algorithm topic, tag difficulty levels, and monitor mastery over time.',
    items: ['Problem Lists', 'Status Tracking', 'Difficulty Filters', 'Progress Dashboard'],
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'See Every Step',
    description:
      'Pause, play, or step forward through algorithm frames to inspect every comparison, swap, and pointer move.',
    icon: 'Play',
  },
  {
    step: '02',
    title: 'Read the Code',
    description:
      'Pair visual states directly with pseudocode, time/space complexity analysis, and Java & JavaScript snippets.',
    icon: 'Code2',
  },
  {
    step: '03',
    title: 'Track Mastery',
    description:
      'Test understanding with MCQs and log LeetCode practice problems in your personal dashboard.',
    icon: 'TrendingUp',
  },
]

export const COMPLEXITY_SNAPSHOT = [
  { name: 'Bubble Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: 'Insertion Sort', best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)', stable: true },
  { name: 'Merge Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(n)', stable: true },
  { name: 'Quick Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)', space: 'O(log n)', stable: false },
  { name: 'Heap Sort', best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)', space: 'O(1)', stable: false },
  { name: 'Binary Search', best: 'O(1)', average: 'O(log n)', worst: 'O(log n)', space: 'O(1)', stable: null },
]

export const ROADMAP_PHASES = [
  { phase: 1, title: 'Project setup', status: 'done' },
  { phase: 2, title: 'Landing page and navigation', status: 'done' },
  { phase: 3, title: 'Sorting visualizer', status: 'next' },
  { phase: 4, title: 'Searching visualizer', status: 'planned' },
  { phase: 5, title: 'Data structure and graph visualizers', status: 'planned' },
  { phase: 6, title: 'Backend and database', status: 'planned' },
  { phase: 7, title: 'Authentication', status: 'planned' },
  { phase: 8, title: 'Learning modules, practice tracker and dashboard', status: 'planned' },
  { phase: 9, title: 'Testing and optimization', status: 'planned' },
  { phase: 10, title: 'Deployment and documentation', status: 'planned' },
]

export const MODULE_PREVIEW_CONFIG = {
  sorting: {
    phase: 'Phase 3',
    title: 'Sorting Visualizer',
    subtitle:
      'Step through classic comparison sorts with animated bars, speed controls, custom input arrays, and live operation counts.',
    icon: 'BarChart3',
    highlights: [
      'Bubble Sort & Selection Sort',
      'Insertion Sort (nearly-sorted friendly)',
      'Merge Sort (divide & conquer tree)',
      'Quick Sort (pivot & partition)',
      'Heap Sort (in-place binary heap)',
      'Play, pause, step, and speed controls',
    ],
  },
  searching: {
    phase: 'Phase 4',
    title: 'Searching Visualizer',
    subtitle:
      'Explore how Linear and Binary Search locate targets while visualizing search bounds, midpoints, and comparison counts.',
    icon: 'Search',
    highlights: [
      'Linear Search on unsorted arrays',
      'Binary Search with low / mid / high markers',
      'Custom target & array input',
      'Side-by-side comparison counts',
    ],
  },
  dataStructures: {
    phase: 'Phase 5',
    title: 'Data Structure Visualizers',
    subtitle:
      'Manipulate fundamental data structures directly and watch nodes, pointers, and tree balances update step by step.',
    icon: 'Network',
    highlights: [
      'Stack (push, pop, peek — LIFO)',
      'Queue (enqueue, dequeue — FIFO)',
      'Linked List (insert, delete, traverse)',
      'Binary Search Tree (insert, search, traversals)',
      'Graph representation (adjacency list)',
    ],
  },
  graphs: {
    phase: 'Phase 5',
    title: 'Graph Algorithms',
    subtitle:
      'Run traversal and shortest-path algorithms across interactive nodes and edges with queue, stack, and distance readouts.',
    icon: 'GitBranch',
    highlights: [
      'Breadth-First Search (BFS)',
      'Depth-First Search (DFS)',
      "Dijkstra's Shortest Path",
      'Frontier & visited state highlights',
    ],
  },
  lessons: {
    phase: 'Phase 8',
    title: 'Guided Lessons',
    subtitle:
      'Concise study guides linking every visual concept to pseudocode, Java and JavaScript implementations, and MCQ checkpoints.',
    icon: 'BookOpen',
    highlights: [
      'Structured topic-by-topic explanations',
      'Pseudocode with line-by-line notes',
      'Java & JavaScript code examples',
      'Interactive multiple-choice quizzes',
    ],
  },
  practice: {
    phase: 'Phase 8',
    title: 'Practice Tracker',
    subtitle:
      'Curate and track LeetCode problems mapped directly to AlgoVerse topics so theory turns into interview readiness.',
    icon: 'CheckSquare',
    highlights: [
      'Curated problem sets by algorithm topic',
      'Easy / Medium / Hard difficulty tags',
      'Status tracking (To Do, Reviewing, Solved)',
      'Personal notes and revision links',
    ],
  },
  dashboard: {
    phase: 'Phase 8',
    title: 'Progress Dashboard',
    subtitle:
      'A personal overview of completed lessons, solved practice problems, quiz accuracy, and topic coverage.',
    icon: 'LayoutDashboard',
    highlights: [
      'Completion progress by topic',
      'Recent visualizers and lessons',
      'MCQ accuracy summary',
      'Backed by user accounts (Phase 7)',
    ],
  },
}
