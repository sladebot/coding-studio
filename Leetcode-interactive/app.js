const STORAGE_KEY = "codingPracticeStudio.v1";

const seedPlan = [
  {
    id: "core",
    title: "Core Coding Week",
    date: "May 12-16",
    summary: "The highest return coding patterns for a focused technical interview screen.",
    focus: ["BFS on grids", "Binary search", "Sliding window", "Heap", "Topological sort"],
    days: [
      {
        id: "may12",
        label: "Tue",
        date: "Tue May 12",
        title: "BFS / Grid Refresh",
        time: "1-2 problems",
        focus: "Queue initialization, level BFS, distance tracking, blocked starts, already solved grids.",
        tasks: ["994. Rotting Oranges", "1091. Shortest Path in Binary Matrix"]
      },
      {
        id: "may13",
        label: "Wed",
        date: "Wed May 13",
        title: "Binary Search Patterns",
        time: "60-90 min",
        focus: "Use left <= right, preserve an answer, and explain search-on-answer clearly.",
        tasks: ["34. Find First and Last Position of Element", "875. Koko Eating Bananas"]
      },
      {
        id: "may14",
        label: "Thu",
        date: "Thu May 14",
        title: "Sliding Window",
        time: "60-90 min",
        focus: "Expand right, shrink left only when invalid, and maintain counts cleanly.",
        tasks: ["3. Longest Substring Without Repeating Characters", "424. Longest Repeating Character Replacement"]
      },
      {
        id: "may15",
        label: "Fri",
        date: "Fri May 15",
        title: "Heap / Priority Queue",
        time: "60-90 min",
        focus: "Choose min heap vs max heap, use Python heapq, and state time complexity.",
        tasks: ["215. Kth Largest Element in an Array", "973. K Closest Points to Origin"]
      },
      {
        id: "may16",
        label: "Sat",
        date: "Sat May 16",
        title: "Longer Practice Block",
        time: "2-3 hr",
        focus: "Choose BFS vs DFS, model graphs, and refresh topological sort basics.",
        tasks: ["200. Number of Islands", "542. 01 Matrix", "207. Course Schedule"]
      }
    ]
  },
  {
    id: "sharpen",
    title: "Final Sharpening",
    date: "May 17-22",
    summary: "Timed mocks, graph review, weakness cleanup, and light interview-day prep.",
    focus: ["Timed mock", "Dijkstra", "Mixed medium", "Weakness redo", "Light review"],
    days: [
      {
        id: "may17",
        label: "Sun",
        date: "Sun May 17",
        title: "Mock Interview Day",
        time: "45 min + review",
        focus: "Pick one unseen-style problem, write down where you got stuck, then rewrite cleanly.",
        tasks: ["286. Walls and Gates", "417. Pacific Atlantic Water Flow", "787. Cheapest Flights Within K Stops"]
      },
      {
        id: "may18",
        label: "Mon",
        date: "Mon May 18",
        title: "Dijkstra / Weighted Graphs",
        time: "60-90 min",
        focus: "BFS works for equal costs; Dijkstra handles non-negative weighted edges.",
        tasks: ["743. Network Delay Time", "Review: why this differs from BFS"]
      },
      {
        id: "may19",
        label: "Tue",
        date: "Tue May 19",
        title: "Mixed Medium Practice",
        time: "45 min timed",
        focus: "Do not overthink. Get a working first pass and narrate tradeoffs before coding.",
        tasks: ["199. Binary Tree Right Side View", "721. Accounts Merge", "1162. As Far from Land as Possible"]
      },
      {
        id: "may20",
        label: "Wed",
        date: "Wed May 20",
        title: "Weakness Cleanup",
        time: "60-90 min",
        focus: "No new patterns. Redo the two problems that slowed you down most.",
        tasks: ["1091. Shortest Path in Binary Matrix", "207. Course Schedule", "743. Network Delay Time", "424. Longest Repeating Character Replacement"]
      },
      {
        id: "may21",
        label: "Thu",
        date: "Thu May 21",
        title: "Light Day",
        time: "45-60 min",
        focus: "Re-read BFS, binary search, heap/Dijkstra templates. Confidence, not exhaustion.",
        tasks: ["733. Flood Fill", "704. Binary Search"]
      },
      {
        id: "may22",
        label: "Fri",
        date: "Fri May 22",
        title: "Interview Day",
        time: "25 min warmup",
        focus: "Clarify I/O, state brute force, code the clean approach, test, and give complexity.",
        tasks: ["10 min BFS template", "10 min binary search template", "5 min complexity phrases"]
      }
    ]
  },
  {
    id: "mle",
    title: "MLE / Research Engineer",
    date: "May 23-31",
    summary: "Shift into ML fundamentals, retrieval, ranking, and system design.",
    focus: ["Embeddings", "Retrieval", "Ranking", "Evaluation", "Training/serving skew"],
    days: [
      {
        id: "may23",
        label: "May 23",
        date: "Weekend May 23-24",
        title: "Light Reset + Mixed Prep",
        time: "Flexible",
        focus: "One graph problem, one DP problem, and one ML design question.",
        tasks: ["1 graph problem", "1 DP problem", "1 system/design-style ML question"]
      },
      {
        id: "may25",
        label: "Mon",
        date: "Mon May 25",
        title: "ML Metrics",
        time: "60-90 min",
        focus: "Precision, recall, ROC-AUC, PR-AUC, and when each metric lies.",
        tasks: ["Precision / recall review", "ROC-AUC vs PR-AUC", "Metric choice examples"]
      },
      {
        id: "may26",
        label: "Tue",
        date: "Tue May 26",
        title: "Embeddings + ANN",
        time: "60-90 min",
        focus: "Embedding quality, nearest neighbor search, indexing, and recall/latency tradeoffs.",
        tasks: ["Embedding basics", "Nearest neighbor search", "ANN tradeoffs"]
      },
      {
        id: "may27",
        label: "Wed",
        date: "Wed May 27",
        title: "Ranking / Recommendations",
        time: "60-90 min",
        focus: "Candidate generation, ranking models, online metrics, and feedback loops.",
        tasks: ["Ranking pipeline", "Recommendation metrics", "Cold start notes"]
      },
      {
        id: "may28",
        label: "Thu",
        date: "Thu May 28",
        title: "Model Debugging",
        time: "60-90 min",
        focus: "Overfitting, leakage, drift, and training/serving skew.",
        tasks: ["Leakage checklist", "Drift examples", "Debugging playbook"]
      },
      {
        id: "may29",
        label: "Fri",
        date: "Fri May 29",
        title: "ML System Design",
        time: "60-90 min",
        focus: "Feature stores, batch vs online inference, monitoring, and rollouts.",
        tasks: ["Feature store basics", "Batch vs online inference", "Monitoring plan"]
      },
      {
        id: "may30",
        label: "May 30",
        date: "Weekend May 30-31",
        title: "Full ML Design",
        time: "2-3 hr",
        focus: "Problem, data, labels, model, metrics, offline/online eval, failures, and scaling.",
        tasks: ["Design visual search for products", "Design perception model evaluation pipeline", "Design embedding-based retrieval", "Design fraud/spam classifier"]
      }
    ]
  }
];

const priorityProblems = [
  "994. Rotting Oranges",
  "1091. Shortest Path in Binary Matrix",
  "34. Find First and Last Position of Element",
  "875. Koko Eating Bananas",
  "207. Course Schedule",
  "743. Network Delay Time",
  "424. Longest Repeating Character Replacement",
  "973. K Closest Points to Origin",
  "200. Number of Islands",
  "787. Cheapest Flights Within K Stops"
];

const strategy = [
  { start: 0, end: 3, title: "Clarify", detail: "Inputs, outputs, constraints, edge cases" },
  { start: 3, end: 7, title: "Approach", detail: "State brute force, then optimal and complexity" },
  { start: 7, end: 30, title: "Code", detail: "Keep names direct; narrate choices" },
  { start: 30, end: 38, title: "Test", detail: "Normal case, edge case, one failure mode" },
  { start: 38, end: 45, title: "Tradeoffs", detail: "Alternatives, memory, and follow-ups" }
];

const codingSteps = [
  "Clarified input/output and constraints",
  "Named the brute force approach",
  "Explained the optimal pattern",
  "Wrote clean code",
  "Tested a normal case",
  "Tested an edge case",
  "Stated time and space complexity"
];

const visualModels = {
  bfsGrid: {
    pattern: "BFS on grids",
    title: "Wavefront Expansion",
    summary: "Start from one or many cells, push neighbors into a queue, and let distance grow one layer at a time.",
    steps: ["Seed the queue with every valid start cell.", "Process exactly one layer before distance increases.", "Mark visited when enqueuing so cells enter once."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="BFS grid wavefront diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <g transform="translate(38 28)">
          <rect class="cell hot" x="0" y="0" width="42" height="42"></rect>
          <rect class="cell ring1" x="48" y="0" width="42" height="42"></rect>
          <rect class="cell ring2" x="96" y="0" width="42" height="42"></rect>
          <rect class="cell wall" x="144" y="0" width="42" height="42"></rect>
          <rect class="cell ring2" x="0" y="48" width="42" height="42"></rect>
          <rect class="cell ring1" x="48" y="48" width="42" height="42"></rect>
          <rect class="cell ring2" x="96" y="48" width="42" height="42"></rect>
          <rect class="cell ring3" x="144" y="48" width="42" height="42"></rect>
          <rect class="cell ring3" x="0" y="96" width="42" height="42"></rect>
          <rect class="cell wall" x="48" y="96" width="42" height="42"></rect>
          <rect class="cell ring3" x="96" y="96" width="42" height="42"></rect>
          <rect class="cell ring4" x="144" y="96" width="42" height="42"></rect>
          <text x="21" y="27">0</text><text x="69" y="27">1</text><text x="117" y="27">2</text>
          <text x="21" y="75">2</text><text x="69" y="75">1</text><text x="117" y="75">2</text><text x="165" y="75">3</text>
          <text x="21" y="123">3</text><text x="117" y="123">3</text><text x="165" y="123">4</text>
        </g>
        <path class="arrow" d="M244 70 h58"></path>
        <path class="arrow" d="M244 110 h42"></path>
        <text class="label" x="238" y="45">queue layers</text>
        <text class="label small" x="238" y="92">dist + 1</text>
        <text class="label small" x="238" y="132">visited</text>
      </svg>`
  },
  binarySearch: {
    pattern: "Binary search",
    title: "Cut the Search Space",
    summary: "Maintain an invariant, test mid, then discard the half that cannot contain the answer.",
    steps: ["Define what true/false means before coding.", "Move left or right based on mid.", "Keep answer when solving first/last position or search-on-answer."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Binary search interval diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <g transform="translate(28 76)">
          <rect class="bar muted" x="0" y="0" width="48" height="44"></rect>
          <rect class="bar muted" x="52" y="0" width="48" height="44"></rect>
          <rect class="bar mid" x="104" y="0" width="48" height="44"></rect>
          <rect class="bar keep" x="156" y="0" width="48" height="44"></rect>
          <rect class="bar keep" x="208" y="0" width="48" height="44"></rect>
          <rect class="bar keep" x="260" y="0" width="48" height="44"></rect>
          <text x="18" y="28">L</text><text x="120" y="-12">mid</text><text x="275" y="28">R</text>
        </g>
        <path class="discard" d="M30 142 h118"></path>
        <path class="arrow" d="M174 142 h124"></path>
        <text class="label" x="44" y="166">discard</text>
        <text class="label" x="214" y="166">keep searching</text>
      </svg>`
  },
  slidingWindow: {
    pattern: "Sliding window",
    title: "Expand, Then Repair",
    summary: "Right pointer explores new characters; left pointer moves only when the window becomes invalid.",
    steps: ["Add the right character into counts.", "Check the validity condition.", "Shrink from the left until valid again."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Sliding window string diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <g transform="translate(30 82)">
          <text class="big-char" x="0" y="0">A</text><text class="big-char" x="42" y="0">B</text><text class="big-char" x="84" y="0">C</text><text class="big-char" x="126" y="0">A</text><text class="big-char" x="168" y="0">D</text><text class="big-char" x="210" y="0">E</text>
          <rect class="window" x="-12" y="-42" width="192" height="72" rx="10"></rect>
          <path class="arrow" d="M186 -12 h50"></path>
          <path class="arrow reverse" d="M6 44 h48"></path>
          <text class="label small" x="-8" y="-56">left</text>
          <text class="label small" x="166" y="-56">right</text>
        </g>
        <text class="label" x="52" y="170">valid window: counts + length rule</text>
      </svg>`
  },
  heap: {
    pattern: "Heap / priority queue",
    title: "Keep Only the Best K",
    summary: "Use heap order to pop the next best candidate, or maintain a size-k heap for top-k problems.",
    steps: ["Pick min-heap or max-heap by what needs to be removed.", "Push candidates with the priority as the first tuple value.", "Trim to k or pop until the target is reached."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Heap tree and top k diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <line class="edge" x1="180" y1="52" x2="112" y2="106"></line><line class="edge" x1="180" y1="52" x2="248" y2="106"></line>
        <line class="edge" x1="112" y1="106" x2="78" y2="158"></line><line class="edge" x1="112" y1="106" x2="146" y2="158"></line>
        <circle class="node hot" cx="180" cy="52" r="25"></circle><circle class="node keep" cx="112" cy="106" r="25"></circle><circle class="node keep" cx="248" cy="106" r="25"></circle><circle class="node muted" cx="78" cy="158" r="25"></circle><circle class="node muted" cx="146" cy="158" r="25"></circle>
        <text x="172" y="59">1</text><text x="104" y="113">4</text><text x="240" y="113">7</text><text x="70" y="165">9</text><text x="138" y="165">8</text>
        <text class="label" x="214" y="34">root pops first</text>
      </svg>`
  },
  topo: {
    pattern: "Topological sort",
    title: "Remove Zero-Indegree Nodes",
    summary: "Model prerequisites as directed edges, then repeatedly take courses with no remaining blockers.",
    steps: ["Build adjacency list and indegree counts.", "Queue every node with indegree zero.", "If processed count is short, a cycle blocks completion."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Topological sort graph diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <path class="arrow" d="M90 72 C130 52, 150 52, 190 72"></path>
        <path class="arrow" d="M90 144 C132 144, 150 132, 190 112"></path>
        <path class="arrow" d="M220 92 C250 98, 270 112, 294 136"></path>
        <circle class="node hot" cx="72" cy="108" r="26"></circle><circle class="node keep" cx="208" cy="92" r="26"></circle><circle class="node keep" cx="310" cy="154" r="26"></circle>
        <text x="64" y="115">0</text><text x="200" y="99">1</text><text x="302" y="161">2</text>
        <text class="label" x="38" y="42">queue: indegree 0</text>
      </svg>`
  },
  dijkstra: {
    pattern: "Dijkstra",
    title: "Cheapest Frontier First",
    summary: "Always expand the currently cheapest known path; skip stale heap entries.",
    steps: ["Store graph as node -> weighted neighbors.", "Push (distance, node) into a min-heap.", "Relax edges when a cheaper distance is found."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Dijkstra weighted graph diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <path class="edge" d="M78 112 L176 62"></path><path class="edge" d="M78 112 L176 158"></path><path class="edge" d="M196 62 L286 112"></path><path class="edge" d="M196 158 L286 112"></path>
        <text class="weight" x="118" y="78">2</text><text class="weight" x="118" y="156">6</text><text class="weight" x="236" y="78">3</text><text class="weight" x="236" y="156">1</text>
        <circle class="node hot" cx="62" cy="112" r="26"></circle><circle class="node keep" cx="192" cy="56" r="26"></circle><circle class="node muted" cx="192" cy="164" r="26"></circle><circle class="node keep" cx="300" cy="112" r="26"></circle>
        <text x="55" y="119">S</text><text x="185" y="63">A</text><text x="185" y="171">B</text><text x="293" y="119">T</text>
        <text class="label" x="42" y="38">heap chooses lowest distance</text>
      </svg>`
  },
  treeBfs: {
    pattern: "Tree BFS",
    title: "One Level at a Time",
    summary: "Traverse level by level; the visible/right-side value is the last node processed at each depth.",
    steps: ["Queue the root.", "Loop over current level size.", "Record the node that represents the view or level result."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Tree level order diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <line class="edge" x1="180" y1="48" x2="110" y2="104"></line><line class="edge" x1="180" y1="48" x2="250" y2="104"></line>
        <line class="edge" x1="250" y1="104" x2="292" y2="160"></line>
        <circle class="node hot" cx="180" cy="48" r="24"></circle><circle class="node muted" cx="110" cy="104" r="24"></circle><circle class="node keep" cx="250" cy="104" r="24"></circle><circle class="node keep" cx="292" cy="160" r="24"></circle>
        <text x="173" y="55">1</text><text x="103" y="111">2</text><text x="243" y="111">3</text><text x="285" y="167">4</text>
        <path class="scan" d="M54 48 h252 M54 104 h252 M54 160 h252"></path>
      </svg>`
  },
  unionFind: {
    pattern: "Union find",
    title: "Merge Components",
    summary: "Each node starts alone; union joins sets, and find with compression returns the representative.",
    steps: ["Initialize parent[i] = i.", "Union connected pairs.", "Count unique roots after compression."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Union find components diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <circle class="node hot" cx="84" cy="76" r="24"></circle><circle class="node keep" cx="150" cy="76" r="24"></circle><circle class="node keep" cx="216" cy="76" r="24"></circle>
        <circle class="node muted" cx="116" cy="150" r="24"></circle><circle class="node muted" cx="246" cy="150" r="24"></circle>
        <path class="edge" d="M108 76 H126 M174 76 H192 M96 98 L108 128 M226 98 L238 128"></path>
        <text x="77" y="83">0</text><text x="143" y="83">1</text><text x="209" y="83">2</text><text x="109" y="157">3</text><text x="239" y="157">4</text>
        <text class="label" x="58" y="38">roots define components</text>
      </svg>`
  },
  mlSystem: {
    pattern: "ML system design",
    title: "Data to Decision Loop",
    summary: "Draw the pipeline from data and labels to offline metrics, online experiment, and monitoring.",
    steps: ["Define the prediction target and labels.", "Pick retrieval/ranking/modeling stages.", "Choose offline metrics, launch plan, and failure monitors."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="ML system design pipeline diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <rect class="box hot" x="22" y="76" width="72" height="48" rx="8"></rect><rect class="box keep" x="116" y="76" width="72" height="48" rx="8"></rect><rect class="box keep" x="210" y="76" width="72" height="48" rx="8"></rect>
        <rect class="box muted" x="116" y="150" width="166" height="38" rx="8"></rect>
        <path class="arrow" d="M96 100 h18 M190 100 h18 M246 126 v22"></path>
        <text class="box-text" x="41" y="105">data</text><text class="box-text" x="130" y="105">model</text><text class="box-text" x="225" y="105">serve</text><text class="box-text" x="150" y="175">evaluate + monitor</text>
      </svg>`
  }
};

const problemVisualMap = {
  "994. Rotting Oranges": "bfsGrid",
  "1091. Shortest Path in Binary Matrix": "bfsGrid",
  "200. Number of Islands": "bfsGrid",
  "542. 01 Matrix": "bfsGrid",
  "286. Walls and Gates": "bfsGrid",
  "417. Pacific Atlantic Water Flow": "bfsGrid",
  "1162. As Far from Land as Possible": "bfsGrid",
  "733. Flood Fill": "bfsGrid",
  "34. Find First and Last Position of Element": "binarySearch",
  "875. Koko Eating Bananas": "binarySearch",
  "704. Binary Search": "binarySearch",
  "3. Longest Substring Without Repeating Characters": "slidingWindow",
  "424. Longest Repeating Character Replacement": "slidingWindow",
  "215. Kth Largest Element in an Array": "heap",
  "973. K Closest Points to Origin": "heap",
  "207. Course Schedule": "topo",
  "743. Network Delay Time": "dijkstra",
  "787. Cheapest Flights Within K Stops": "dijkstra",
  "199. Binary Tree Right Side View": "treeBfs",
  "721. Accounts Merge": "unionFind",
  "Design visual search for products": "mlSystem",
  "Design perception model evaluation pipeline": "mlSystem",
  "Design embedding-based retrieval": "mlSystem",
  "Design fraud/spam classifier": "mlSystem"
};

const problemBriefs = {
  "994. Rotting Oranges": {
    url: "https://leetcode.com/problems/rotting-oranges/",
    goal: "Given a grid of empty cells, fresh oranges, and rotten oranges, compute how many minutes it takes for rot to spread to every reachable fresh orange. Return -1 if any fresh orange is isolated.",
    input: "grid: List[List[int]] where 0 is empty, 1 is fresh, and 2 is rotten.",
    output: "Minimum minutes until no fresh oranges remain, or -1.",
    edges: ["No fresh oranges at the start", "Multiple rotten sources", "Fresh oranges blocked by empty cells", "Single-cell grid"],
    hints: ["Use multi-source BFS", "Seed the queue with all rotten oranges", "Track fresh count and decrement when rotting"]
  },
  "1091. Shortest Path in Binary Matrix": {
    url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    goal: "Find the length of the shortest clear path from the top-left cell to the bottom-right cell in a square binary grid, moving in eight directions.",
    input: "grid: List[List[int]] where 0 is open and 1 is blocked.",
    output: "Shortest path length measured in visited cells, or -1 if no path exists.",
    edges: ["Start cell blocked", "End cell blocked", "1x1 grid", "Diagonal movement is required"],
    hints: ["Use BFS because each move has equal cost", "Mark visited when enqueuing", "Store distance with the queue item or process by levels"]
  },
  "34. Find First and Last Position of Element": {
    url: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    goal: "In a sorted array, locate the first and last index where target appears.",
    input: "nums: List[int], target: int.",
    output: "[first_index, last_index], or [-1, -1] if target is absent.",
    edges: ["Empty array", "Target appears once", "Target at either boundary", "Target missing between values"],
    hints: ["Run binary search twice", "When you find target, keep searching left for first position", "Search right for last position"]
  },
  "875. Koko Eating Bananas": {
    url: "https://leetcode.com/problems/koko-eating-bananas/",
    goal: "Find the slowest integer eating speed that allows all banana piles to be finished within the given number of hours.",
    input: "piles: List[int], h: int.",
    output: "Minimum valid speed as an integer.",
    edges: ["One pile", "Hours equal number of piles", "Very large pile sizes", "Answer equals max pile"],
    hints: ["Binary search the answer", "Feasibility is total hours at a candidate speed", "Use ceiling division for each pile"]
  },
  "3. Longest Substring Without Repeating Characters": {
    url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    goal: "Find the maximum length of a contiguous substring containing no repeated characters.",
    input: "s: str.",
    output: "Length of the longest duplicate-free substring.",
    edges: ["Empty string", "All same character", "Repeated character outside current window", "Unicode or mixed characters if allowed"],
    hints: ["Use a sliding window", "Move right to include characters", "Move left past duplicates", "Track last seen index or counts"]
  },
  "424. Longest Repeating Character Replacement": {
    url: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    goal: "Find the longest substring that can be turned into all one repeated character using at most k replacements.",
    input: "s: str, k: int.",
    output: "Maximum valid window length.",
    edges: ["k is 0", "String already uniform", "k larger than needed", "Window validity changes after shrink"],
    hints: ["Maintain character counts in the window", "Window is valid when length - max_count <= k", "Only shrink when invalid"]
  },
  "215. Kth Largest Element in an Array": {
    url: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    goal: "Return the kth largest value in an unsorted array.",
    input: "nums: List[int], k: int.",
    output: "The kth largest integer.",
    edges: ["Duplicate values", "k is 1", "k equals array length", "Negative numbers"],
    hints: ["A size-k min heap keeps the k largest values", "The heap root becomes the answer", "Quickselect is another common approach"]
  },
  "973. K Closest Points to Origin": {
    url: "https://leetcode.com/problems/k-closest-points-to-origin/",
    goal: "Return any k points with the smallest Euclidean distance from the origin.",
    input: "points: List[List[int]], k: int.",
    output: "A list of k closest points; order usually does not matter.",
    edges: ["Ties in distance", "k equals number of points", "Negative coordinates", "Origin point included"],
    hints: ["Compare squared distance to avoid square roots", "Use heap or sort", "For heap, choose whether to keep size k or pop k times"]
  },
  "200. Number of Islands": {
    url: "https://leetcode.com/problems/number-of-islands/",
    goal: "Count connected groups of land cells in a grid, where land connects horizontally and vertically.",
    input: "grid: List[List[str]] with '1' for land and '0' for water.",
    output: "Number of islands.",
    edges: ["Empty or all-water grid", "All land", "Thin diagonal-only contact does not connect", "Mutating grid vs visited set"],
    hints: ["Scan every cell", "Start BFS/DFS when unvisited land is found", "Mark the entire component visited"]
  },
  "542. 01 Matrix": {
    url: "https://leetcode.com/problems/01-matrix/",
    goal: "For every cell in a binary matrix, compute the distance to the nearest zero.",
    input: "mat: List[List[int]] containing 0 and 1.",
    output: "Matrix of equal size with nearest-zero distances.",
    edges: ["All zeros", "Zeros at borders", "Large matrix", "Avoid running BFS from every one"],
    hints: ["Use multi-source BFS from every zero", "Initialize one cells as unvisited", "First visit gives shortest distance"]
  },
  "207. Course Schedule": {
    url: "https://leetcode.com/problems/course-schedule/",
    goal: "Determine whether all courses can be completed given prerequisite pairs.",
    input: "numCourses: int, prerequisites: List[List[int]].",
    output: "True if there is no prerequisite cycle, otherwise False.",
    edges: ["No prerequisites", "Self-cycle", "Disconnected course groups", "Duplicate edges"],
    hints: ["Model courses as a directed graph", "Use indegree and topological sort", "Processed count must equal numCourses"]
  },
  "787. Cheapest Flights Within K Stops": {
    url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    goal: "Find the cheapest flight cost from source to destination using at most k intermediate stops.",
    input: "n: int, flights: List[List[int]], src: int, dst: int, k: int.",
    output: "Minimum price, or -1 if no route satisfies the stop limit.",
    edges: ["Direct flight only", "Cheaper path with too many stops", "Destination unreachable", "Cycles in flight graph"],
    hints: ["Track both cost and stops", "Dijkstra-style heap needs stop-aware state", "Bellman-Ford for k+1 edges is also common"]
  },
  "743. Network Delay Time": {
    url: "https://leetcode.com/problems/network-delay-time/",
    goal: "Given directed weighted edges and a starting node, find when all nodes receive the signal.",
    input: "times: List[List[int]], n: int, k: int.",
    output: "Maximum shortest-path distance from k, or -1 if some node is unreachable.",
    edges: ["Unreachable node", "Single node", "Multiple outgoing edges", "Stale heap entries"],
    hints: ["Use Dijkstra because weights are non-negative", "Build adjacency list", "Answer is max finalized distance"]
  },
  "733. Flood Fill": {
    url: "https://leetcode.com/problems/flood-fill/",
    goal: "Recolor the connected component containing the starting pixel, using four-direction connectivity and matching the original color.",
    input: "image: List[List[int]], sr: int, sc: int, color: int.",
    output: "The modified image.",
    edges: ["New color equals original color", "Starting pixel at border", "Single pixel image", "Large connected area"],
    hints: ["Store original color before changing", "Use BFS or DFS", "Only visit same-color neighbors"]
  },
  "704. Binary Search": {
    url: "https://leetcode.com/problems/binary-search/",
    goal: "Find a target value in a sorted array using logarithmic search.",
    input: "nums: List[int], target: int.",
    output: "Index of target, or -1 if absent.",
    edges: ["Empty array", "Target at first or last index", "Target not present", "Single-element array"],
    hints: ["Use left <= right", "Compute mid safely", "Move the correct bound after comparison"]
  },
  "286. Walls and Gates": {
    url: "https://leetcode.com/problems/walls-and-gates/",
    goal: "Fill each empty room with its distance to the nearest gate while leaving walls unchanged.",
    input: "rooms: List[List[int]] with walls, gates, and empty rooms.",
    output: "Modify the grid in-place with nearest gate distances.",
    edges: ["No gates", "Rooms blocked by walls", "Multiple gates", "Already-filled gates"],
    hints: ["Use multi-source BFS from every gate", "First visit to a room is the nearest gate", "Write distance directly into the grid"]
  },
  "417. Pacific Atlantic Water Flow": {
    url: "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    goal: "Find cells from which water can flow to both oceans based on neighboring heights.",
    input: "heights: List[List[int]].",
    output: "Coordinates that can reach both ocean borders.",
    edges: ["Single row or column", "Flat grid", "Strictly increasing or decreasing heights", "Avoid per-cell DFS duplication"],
    hints: ["Reverse the flow: start from ocean borders", "A reverse move can go to equal or higher height", "Intersect Pacific-reachable and Atlantic-reachable sets"]
  },
  "199. Binary Tree Right Side View": {
    url: "https://leetcode.com/problems/binary-tree-right-side-view/",
    goal: "Return the values visible when viewing a binary tree from the right side.",
    input: "root: Optional[TreeNode].",
    output: "List of rightmost values by depth.",
    edges: ["Empty tree", "Only left children", "Only right children", "Mixed missing children"],
    hints: ["Use BFS by level and take the last node", "DFS right-first can record first node at each depth", "Track depth explicitly"]
  },
  "721. Accounts Merge": {
    url: "https://leetcode.com/problems/accounts-merge/",
    goal: "Merge accounts that belong to the same person when they share at least one email address.",
    input: "accounts: List[List[str]] where first item is a name and the rest are emails.",
    output: "Merged accounts with sorted emails.",
    edges: ["Same name but unrelated emails", "Multiple accounts chained by shared emails", "Duplicate emails", "Sorting output emails"],
    hints: ["Use union-find over emails", "Map each email to a name", "Group emails by representative root"]
  },
  "1162. As Far from Land as Possible": {
    url: "https://leetcode.com/problems/as-far-from-land-as-possible/",
    goal: "Find the water cell whose distance to the nearest land cell is as large as possible.",
    input: "grid: List[List[int]] with 1 as land and 0 as water.",
    output: "Maximum nearest-land distance, or -1 if no valid water/land mix exists.",
    edges: ["All land", "All water", "Single land source", "Multiple land sources"],
    hints: ["Use multi-source BFS from all land", "Last water layer reached has the maximum distance", "Return -1 for all-land or all-water"]
  }
};

function frameSvg(key, step) {
  if (key === "binarySearch") return binarySearchFrame(step);
  if (key === "slidingWindow") return slidingWindowFrame(step);
  if (key === "heap") return heapFrame(step);
  if (key === "topo") return topoFrame(step);
  if (key === "dijkstra") return dijkstraFrame(step);
  if (key === "treeBfs") return treeFrame(step);
  if (key === "unionFind") return unionFindFrame(step);
  if (key === "mlSystem") return mlSystemFrame(step);
  return bfsGridFrame(step);
}

const animationCopy = {
  bfsGrid: [
    ["Initialize", "Put all starting cells into the queue and mark them visited before the loop starts."],
    ["Layer 1", "Pop the first layer and enqueue valid neighbors. These cells become distance or minute 1."],
    ["Layer 2", "Process exactly the current queue length before incrementing the distance again."],
    ["Finish", "When the queue is empty, verify whether any target cells remain unreachable."]
  ],
  binarySearch: [
    ["Bounds", "Start with left and right covering the full sorted search space."],
    ["Midpoint", "Check mid and use the invariant to decide which half cannot hold the answer."],
    ["Keep answer", "For first/last position or answer search, store the candidate before moving a bound."],
    ["Converge", "Stop when the bounds cross; the stored answer is the result."]
  ],
  slidingWindow: [
    ["Expand", "Move right and add the new value into the window counts."],
    ["Detect invalid", "The window is too expensive or has a duplicate, so it cannot be accepted yet."],
    ["Shrink", "Move left only until the window becomes valid again."],
    ["Record best", "After each valid window, update the best length."]
  ],
  heap: [
    ["Push", "Push candidates with priority first, such as distance or value."],
    ["Trim or pop", "Pop the heap root when it is no longer part of the best k or when expanding next."],
    ["Maintain k", "For top-k, keep the heap size fixed so the root is the next item to discard."],
    ["Answer", "The remaining heap or kth pop gives the result."]
  ],
  topo: [
    ["Indegree", "Count incoming prerequisite edges for every node."],
    ["Queue zeros", "Only nodes with indegree 0 can be taken now."],
    ["Remove edges", "When a node is taken, decrement indegree for its neighbors."],
    ["Cycle check", "If processed nodes are fewer than total nodes, a cycle remains."]
  ],
  dijkstra: [
    ["Start", "Distance to the source is 0; all other distances are unknown."],
    ["Cheapest node", "Pop the node with the smallest known distance from the heap."],
    ["Relax edges", "If going through this node improves a neighbor, update and push it."],
    ["Done", "Once the heap is empty, the distance table holds shortest paths."]
  ],
  treeBfs: [
    ["Root", "Start the queue with the root."],
    ["Level loop", "Process exactly the current level size."],
    ["Record view", "For right-side view, record the last node in the level."],
    ["Next level", "Push children for the next level and repeat."]
  ],
  unionFind: [
    ["Singletons", "Each node starts as its own parent."],
    ["Find roots", "Find returns the representative for each node's component."],
    ["Union", "Connected nodes are merged under one representative."],
    ["Count roots", "Compress paths and count unique representatives."]
  ],
  mlSystem: [
    ["Define target", "Name the prediction and label before discussing models."],
    ["Build candidates", "Move from data into retrieval or feature generation."],
    ["Rank or predict", "Score candidates with the model and serve the result."],
    ["Evaluate loop", "Monitor offline metrics, online experiments, drift, and failures."]
  ]
};

function getAnimation(key) {
  const frames = animationCopy[key] || animationCopy.bfsGrid;
  return frames.map(([title, note], index) => ({
    title,
    note,
    diagram: frameSvg(key, index)
  }));
}

function svgCell(x, y, label, className) {
  return `<rect class="cell ${className}" x="${x}" y="${y}" width="42" height="42"></rect><text x="${x + 21}" y="${y + 27}">${label}</text>`;
}

function bfsGridFrame(step) {
  const cells = [
    [0, 0, "0", 0], [48, 0, "1", 1], [96, 0, "2", 2], [144, 0, "", null],
    [0, 48, "2", 2], [48, 48, "1", 1], [96, 48, "2", 2], [144, 48, "3", 3],
    [0, 96, "3", 3], [48, 96, "", null], [96, 96, "3", 3], [144, 96, "4", 4]
  ].map(([x, y, label, dist]) => {
    const cls = dist === null ? "wall" : dist === step ? "active-step" : dist < step ? "seen-step" : "pending-step";
    return svgCell(x, y, label, cls);
  }).join("");
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative BFS grid animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <g transform="translate(38 28)">${cells}</g>
    <text class="label" x="236" y="58">queue layer ${step}</text>
    <path class="arrow" d="M236 78 h62"></path>
    <text class="label small" x="236" y="112">neighbors become next layer</text>
  </svg>`;
}

function binarySearchFrame(step) {
  const states = [
    { left: 0, mid: 3, right: 6, answer: -1 },
    { left: 4, mid: 5, right: 6, answer: -1 },
    { left: 4, mid: 4, right: 4, answer: 4 },
    { left: 5, mid: 5, right: 4, answer: 4 }
  ];
  const state = states[step];
  const bars = [1, 3, 5, 7, 8, 8, 10].map((value, index) => {
    const cls = index === state.mid ? "active-step" : index < state.left || index > state.right ? "seen-step" : "pending-step";
    return `<rect class="bar ${cls}" x="${index * 44}" y="0" width="38" height="44"></rect><text x="${index * 44 + 19}" y="28">${value}</text>`;
  }).join("");
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative binary search animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <g transform="translate(28 78)">${bars}</g>
    <text class="label" x="36" y="48">L=${state.left}  mid=${state.mid}  R=${state.right}</text>
    <text class="label" x="36" y="164">answer = ${state.answer}</text>
  </svg>`;
}

function slidingWindowFrame(step) {
  const states = [
    { left: 0, right: 0, best: 1 },
    { left: 0, right: 3, best: 3 },
    { left: 1, right: 3, best: 3 },
    { left: 1, right: 5, best: 5 }
  ];
  const state = states[step];
  const chars = ["A", "B", "C", "A", "D", "E"].map((char, index) => {
    const cls = index === state.right ? "active-step" : index >= state.left && index <= state.right ? "seen-step" : "pending-step";
    return `<rect class="bar ${cls}" x="${index * 46}" y="-38" width="38" height="52"></rect><text class="big-char" x="${index * 46 + 8}" y="0">${char}</text>`;
  }).join("");
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative sliding window animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <g transform="translate(42 104)">${chars}</g>
    <text class="label" x="42" y="54">left=${state.left}, right=${state.right}</text>
    <text class="label" x="42" y="170">best length = ${state.best}</text>
  </svg>`;
}

function heapFrame(step) {
  const labels = step === 0 ? ["2", "7", "4", "9", "8"] : step === 1 ? ["4", "7", "5", "9", "8"] : step === 2 ? ["5", "7", "6", "9", "8"] : ["6", "7", "8", "9"];
  const node = (x, y, value, index) => `<circle class="node ${index === 0 ? "active-step" : index <= 2 ? "seen-step" : "pending-step"}" cx="${x}" cy="${y}" r="25"></circle><text x="${x - 8}" y="${y + 7}">${value}</text>`;
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative heap animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <line class="edge" x1="180" y1="52" x2="112" y2="106"></line><line class="edge" x1="180" y1="52" x2="248" y2="106"></line>
    <line class="edge" x1="112" y1="106" x2="78" y2="158"></line><line class="edge" x1="112" y1="106" x2="146" y2="158"></line>
    ${node(180, 52, labels[0], 0)}${node(112, 106, labels[1] || "", 1)}${node(248, 106, labels[2] || "", 2)}${node(78, 158, labels[3] || "", 3)}${node(146, 158, labels[4] || "", 4)}
    <text class="label" x="38" y="36">${step < 3 ? "root is next to compare/pop" : "heap now holds the answer set"}</text>
  </svg>`;
}

function topoFrame(step) {
  const classes = ["active-step", step >= 1 ? "active-step" : "pending-step", step >= 2 ? "active-step" : "pending-step"];
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative topological sort animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <path class="arrow" d="M94 108 H184"></path><path class="arrow" d="M224 108 H284"></path>
    <circle class="node ${classes[0]}" cx="72" cy="108" r="26"></circle><circle class="node ${classes[1]}" cx="208" cy="108" r="26"></circle><circle class="node ${classes[2]}" cx="310" cy="108" r="26"></circle>
    <text x="64" y="115">0</text><text x="200" y="115">1</text><text x="302" y="115">2</text>
    <text class="label" x="36" y="46">processed: ${Math.min(step + 1, 3)} / 3</text>
    <text class="label small" x="36" y="166">remove node, then decrement neighbor indegree</text>
  </svg>`;
}

function dijkstraFrame(step) {
  const dist = [
    ["S=0", "A=∞", "B=∞", "T=∞"],
    ["S=0", "A=2", "B=6", "T=∞"],
    ["S=0", "A=2", "B=6", "T=5"],
    ["S=0", "A=2", "B=6", "T=5"]
  ][step];
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative Dijkstra animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <path class="edge" d="M78 112 L176 62"></path><path class="edge" d="M78 112 L176 158"></path><path class="edge" d="M196 62 L286 112"></path><path class="edge" d="M196 158 L286 112"></path>
    <circle class="node ${step === 0 ? "active-step" : "seen-step"}" cx="62" cy="112" r="26"></circle><circle class="node ${step === 1 ? "active-step" : step > 1 ? "seen-step" : "pending-step"}" cx="192" cy="56" r="26"></circle><circle class="node pending-step" cx="192" cy="164" r="26"></circle><circle class="node ${step >= 2 ? "active-step" : "pending-step"}" cx="300" cy="112" r="26"></circle>
    <text x="55" y="119">S</text><text x="185" y="63">A</text><text x="185" y="171">B</text><text x="293" y="119">T</text>
    <text class="label" x="34" y="36">${dist.join("  ")}</text>
  </svg>`;
}

function treeFrame(step) {
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative tree BFS animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <line class="edge" x1="180" y1="48" x2="110" y2="104"></line><line class="edge" x1="180" y1="48" x2="250" y2="104"></line><line class="edge" x1="250" y1="104" x2="292" y2="160"></line>
    <circle class="node ${step === 0 ? "active-step" : "seen-step"}" cx="180" cy="48" r="24"></circle><circle class="node ${step === 1 ? "active-step" : step > 1 ? "seen-step" : "pending-step"}" cx="110" cy="104" r="24"></circle><circle class="node ${step === 2 ? "active-step" : step > 2 ? "seen-step" : "pending-step"}" cx="250" cy="104" r="24"></circle><circle class="node ${step === 3 ? "active-step" : "pending-step"}" cx="292" cy="160" r="24"></circle>
    <text x="173" y="55">1</text><text x="103" y="111">2</text><text x="243" y="111">3</text><text x="285" y="167">4</text>
    <text class="label" x="42" y="194">right side view so far: ${step === 0 ? "[1]" : step < 3 ? "[1, 3]" : "[1, 3, 4]"}</text>
  </svg>`;
}

function unionFindFrame(step) {
  const edgeClass = step >= 2 ? "edge active-edge" : "edge";
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative union find animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <path class="${edgeClass}" d="M108 76 H126 M174 76 H192"></path>
    <circle class="node ${step === 0 ? "active-step" : "seen-step"}" cx="84" cy="76" r="24"></circle><circle class="node ${step >= 1 ? "active-step" : "pending-step"}" cx="150" cy="76" r="24"></circle><circle class="node ${step >= 2 ? "active-step" : "pending-step"}" cx="216" cy="76" r="24"></circle>
    <circle class="node pending-step" cx="116" cy="150" r="24"></circle><circle class="node pending-step" cx="246" cy="150" r="24"></circle>
    <text x="77" y="83">0</text><text x="143" y="83">1</text><text x="209" y="83">2</text><text x="109" y="157">3</text><text x="239" y="157">4</text>
    <text class="label" x="42" y="38">${step < 2 ? "find roots" : step === 2 ? "union connected roots" : "count unique roots"}</text>
  </svg>`;
}

function mlSystemFrame(step) {
  const cls = (index) => index === step ? "active-step" : index < step ? "seen-step" : "pending-step";
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative ML system design animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <rect class="box ${cls(0)}" x="22" y="76" width="72" height="48" rx="8"></rect><rect class="box ${cls(1)}" x="116" y="76" width="72" height="48" rx="8"></rect><rect class="box ${cls(2)}" x="210" y="76" width="72" height="48" rx="8"></rect><rect class="box ${cls(3)}" x="116" y="150" width="166" height="38" rx="8"></rect>
    <path class="arrow" d="M96 100 h18 M190 100 h18 M246 126 v22"></path>
    <text class="box-text" x="41" y="105">label</text><text class="box-text" x="126" y="105">data</text><text class="box-text" x="225" y="105">model</text><text class="box-text" x="150" y="175">evaluate</text>
  </svg>`;
}

const problemHarnesses = {
  "994. Rotting Oranges": {
    fn: "orangesRotting",
    stub: `from typing import List\nfrom collections import deque\n\nclass Solution:\n    def orangesRotting(self, grid: List[List[int]]) -> int:\n        # Return the minutes until every fresh orange rots, or -1.\n        pass\n`,
    tests: [
      { args: [[[2,1,1],[1,1,0],[0,1,1]]], expected: 4 },
      { args: [[[2,1,1],[0,1,1],[1,0,1]]], expected: -1 },
      { args: [[[0,2]]], expected: 0 }
    ]
  },
  "1091. Shortest Path in Binary Matrix": {
    fn: "shortestPathBinaryMatrix",
    stub: `from typing import List\nfrom collections import deque\n\nclass Solution:\n    def shortestPathBinaryMatrix(self, grid: List[List[int]]) -> int:\n        # Return shortest 8-direction path length from top-left to bottom-right.\n        pass\n`,
    tests: [
      { args: [[[0,1],[1,0]]], expected: 2 },
      { args: [[[0,0,0],[1,1,0],[1,1,0]]], expected: 4 },
      { args: [[[1,0,0],[1,1,0],[1,1,0]]], expected: -1 }
    ]
  },
  "34. Find First and Last Position of Element": {
    fn: "searchRange",
    stub: `from typing import List\n\nclass Solution:\n    def searchRange(self, nums: List[int], target: int) -> List[int]:\n        # Return [first_index, last_index].\n        pass\n`,
    tests: [
      { args: [[5,7,7,8,8,10], 8], expected: [3,4] },
      { args: [[5,7,7,8,8,10], 6], expected: [-1,-1] },
      { args: [[], 0], expected: [-1,-1] }
    ]
  },
  "875. Koko Eating Bananas": {
    fn: "minEatingSpeed",
    stub: `from typing import List\n\nclass Solution:\n    def minEatingSpeed(self, piles: List[int], h: int) -> int:\n        # Return the minimum integer eating speed.\n        pass\n`,
    tests: [
      { args: [[3,6,7,11], 8], expected: 4 },
      { args: [[30,11,23,4,20], 5], expected: 30 },
      { args: [[30,11,23,4,20], 6], expected: 23 }
    ]
  },
  "3. Longest Substring Without Repeating Characters": {
    fn: "lengthOfLongestSubstring",
    stub: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        # Return length of the longest substring without duplicate characters.\n        pass\n`,
    tests: [
      { args: ["abcabcbb"], expected: 3 },
      { args: ["bbbbb"], expected: 1 },
      { args: ["pwwkew"], expected: 3 }
    ]
  },
  "424. Longest Repeating Character Replacement": {
    fn: "characterReplacement",
    stub: `class Solution:\n    def characterReplacement(self, s: str, k: int) -> int:\n        # Return longest valid window length after at most k replacements.\n        pass\n`,
    tests: [
      { args: ["ABAB", 2], expected: 4 },
      { args: ["AABABBA", 1], expected: 4 },
      { args: ["AAAA", 0], expected: 4 }
    ]
  },
  "215. Kth Largest Element in an Array": {
    fn: "findKthLargest",
    stub: `from typing import List\n\nclass Solution:\n    def findKthLargest(self, nums: List[int], k: int) -> int:\n        # Return the kth largest value.\n        pass\n`,
    tests: [
      { args: [[3,2,1,5,6,4], 2], expected: 5 },
      { args: [[3,2,3,1,2,4,5,5,6], 4], expected: 4 }
    ]
  },
  "973. K Closest Points to Origin": {
    fn: "kClosest",
    stub: `from typing import List\n\nclass Solution:\n    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:\n        # Return any k points closest to [0, 0].\n        pass\n`,
    tests: [
      { args: [[[1,3],[-2,2]], 1], expected: [[-2,2]], unordered: true },
      { args: [[[3,3],[5,-1],[-2,4]], 2], expected: [[3,3],[-2,4]], unordered: true }
    ]
  },
  "200. Number of Islands": {
    fn: "numIslands",
    stub: `from typing import List\n\nclass Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        # Grid contains \"1\" land and \"0\" water; return island count.\n        pass\n`,
    tests: [
      { args: [[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]], expected: 1 },
      { args: [[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]], expected: 3 }
    ]
  },
  "542. 01 Matrix": {
    fn: "updateMatrix",
    stub: `from typing import List\nfrom collections import deque\n\nclass Solution:\n    def updateMatrix(self, mat: List[List[int]]) -> List[List[int]]:\n        # Return distance from each cell to the nearest 0.\n        pass\n`,
    tests: [
      { args: [[[0,0,0],[0,1,0],[0,0,0]]], expected: [[0,0,0],[0,1,0],[0,0,0]] },
      { args: [[[0,0,0],[0,1,0],[1,1,1]]], expected: [[0,0,0],[0,1,0],[1,2,1]] }
    ]
  },
  "207. Course Schedule": {
    fn: "canFinish",
    stub: `from typing import List\n\nclass Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        # Return True if all courses can be completed.\n        pass\n`,
    tests: [
      { args: [2, [[1,0]]], expected: true },
      { args: [2, [[1,0],[0,1]]], expected: false }
    ]
  },
  "787. Cheapest Flights Within K Stops": {
    fn: "findCheapestPrice",
    stub: `from typing import List\n\nclass Solution:\n    def findCheapestPrice(self, n: int, flights: List[List[int]], src: int, dst: int, k: int) -> int:\n        # Return cheapest price from src to dst with at most k stops.\n        pass\n`,
    tests: [
      { args: [4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1], expected: 700 },
      { args: [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 1], expected: 200 },
      { args: [3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0], expected: 500 }
    ]
  },
  "743. Network Delay Time": {
    fn: "networkDelayTime",
    stub: `from typing import List\n\nclass Solution:\n    def networkDelayTime(self, times: List[List[int]], n: int, k: int) -> int:\n        # Return time for signal from k to reach all nodes, or -1.\n        pass\n`,
    tests: [
      { args: [[[2,1,1],[2,3,1],[3,4,1]], 4, 2], expected: 2 },
      { args: [[[1,2,1]], 2, 1], expected: 1 },
      { args: [[[1,2,1]], 2, 2], expected: -1 }
    ]
  },
  "733. Flood Fill": {
    fn: "floodFill",
    stub: `from typing import List\n\nclass Solution:\n    def floodFill(self, image: List[List[int]], sr: int, sc: int, color: int) -> List[List[int]]:\n        # Return image after replacing the connected component color.\n        pass\n`,
    tests: [
      { args: [[[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2], expected: [[2,2,2],[2,2,0],[2,0,1]] },
      { args: [[[0,0,0],[0,0,0]], 0, 0, 0], expected: [[0,0,0],[0,0,0]] }
    ]
  },
  "704. Binary Search": {
    fn: "search",
    stub: `from typing import List\n\nclass Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        # Return target index, or -1.\n        pass\n`,
    tests: [
      { args: [[-1,0,3,5,9,12], 9], expected: 4 },
      { args: [[-1,0,3,5,9,12], 2], expected: -1 }
    ]
  }
};

const defaultState = {
  activePhase: 0,
  activeDayByPhase: {},
  selectedProblem: "",
  selectedProblemId: "",
  timerSeconds: 45 * 60,
  progress: {},
  stepProgress: {},
  codeByProblem: {},
  codeLanguage: "python",
  visualStep: 0,
  scratchpads: {},
  notes: "",
  customProblems: []
};

let state = loadState();
let timerId = null;
let visualTimerId = null;

const $ = (selector) => document.querySelector(selector);

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || "{}";
    const parsed = JSON.parse(saved);
    if (parsed.codeLanguage !== "python") {
      parsed.codeByProblem = {};
      parsed.codeLanguage = "python";
    }
    return { ...defaultState, ...parsed };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  const persisted = { ...state };
  delete persisted.timerSeconds;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
}

function allPhases() {
  const phases = structuredClone(seedPlan);
  state.customProblems.forEach((problem) => {
    const phase = phases.find((item) => item.id === problem.phaseId) || phases[0];
    let day = phase.days.find((item) => item.id === `custom-${problem.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
    if (!day) {
      day = {
        id: `custom-${problem.topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        label: "Custom",
        date: "Custom",
        title: problem.topic,
        time: "Flexible",
        focus: problem.focus || "Custom practice problem.",
        tasks: []
      };
      phase.days.push(day);
    }
    day.tasks.push(problem.name);
    if (problem.focus && !phase.focus.includes(problem.topic)) phase.focus.push(problem.topic);
  });
  return phases;
}

function problemId(problem) {
  return problem.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getActivePhase() {
  return allPhases()[state.activePhase];
}

function getActiveDay() {
  const phase = getActivePhase();
  const index = state.activeDayByPhase[phase.id] || 0;
  return phase.days[index] || phase.days[0];
}

function getProblems(phase) {
  return phase.days.flatMap((day) => day.tasks.map((task) => ({ ...day, problem: task, problemId: problemId(task) })));
}

function isProblemDone(problem) {
  return Boolean(state.progress[problemId(problem)]);
}

function setSelectedProblem(problem) {
  state.selectedProblem = problem;
  state.selectedProblemId = problemId(problem);
  state.visualStep = 0;
  stopVisualPlayback();
  saveState();
  renderProblemList();
  renderCodingPanel();
  renderVisualModel();
  renderCodeEditor();
}

function inferVisualKey(problem) {
  const text = problem.toLowerCase();
  if (problemVisualMap[problem]) return problemVisualMap[problem];
  if (text.includes("island") || text.includes("grid") || text.includes("matrix") || text.includes("flood")) return "bfsGrid";
  if (text.includes("binary search") || text.includes("koko") || text.includes("position")) return "binarySearch";
  if (text.includes("substring") || text.includes("window") || text.includes("replacement")) return "slidingWindow";
  if (text.includes("k closest") || text.includes("kth") || text.includes("heap") || text.includes("priority")) return "heap";
  if (text.includes("course") || text.includes("schedule") || text.includes("topological")) return "topo";
  if (text.includes("network") || text.includes("flight") || text.includes("dijkstra") || text.includes("weighted")) return "dijkstra";
  if (text.includes("tree") || text.includes("view")) return "treeBfs";
  if (text.includes("account") || text.includes("province") || text.includes("union")) return "unionFind";
  if (text.includes("model") || text.includes("retrieval") || text.includes("ranking") || text.includes("classifier") || text.includes("embedding")) return "mlSystem";
  return "bfsGrid";
}

function renderVisualModel() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const key = inferVisualKey(selected);
  const visual = visualModels[key];
  const frames = getAnimation(key);
  state.visualStep = Math.min(state.visualStep || 0, frames.length - 1);
  const frame = frames[state.visualStep];
  $("#visualStage").innerHTML = frame.diagram;
  $("#visualPattern").textContent = visual.pattern;
  $("#visualTitle").textContent = visual.title;
  $("#visualSummary").textContent = visual.summary;
  const list = $("#visualSteps");
  list.innerHTML = "";
  visual.steps.forEach((step) => {
    const item = document.createElement("li");
    item.textContent = step;
    list.appendChild(item);
  });
  $("#visualCounter").textContent = `${state.visualStep + 1}/${frames.length}`;
  $("#visualFrameNote").textContent = `${frame.title}: ${frame.note}`;
  $("#animateVisual").textContent = visualTimerId ? "Pause" : "Play";
}

function setVisualStep(delta) {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const frames = getAnimation(inferVisualKey(selected));
  state.visualStep = (state.visualStep + delta + frames.length) % frames.length;
  saveState();
  renderVisualModel();
}

function stopVisualPlayback() {
  window.clearInterval(visualTimerId);
  visualTimerId = null;
}

function getHarness(problem) {
  return problemHarnesses[problem] || null;
}

function getEditorCode(problem) {
  const key = problemId(problem);
  const harness = getHarness(problem);
  if (state.codeByProblem[key]) return state.codeByProblem[key];
  if (harness) return harness.stub;
  const name = problem.replace(/^\d+\.\s*/, "");
  return `class Solution:\n    def solve(self, *args):\n        \"\"\"${name}\n        Add your own test cases once this problem has a built-in harness.\n        \"\"\"\n        pass\n`;
}

function updateEditorGutter() {
  const lines = $("#codeEditor").value.split("\n").length;
  $("#editorGutter").textContent = Array.from({ length: lines }, (_, index) => index + 1).join("\n");
}

function renderCodeEditor() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  $("#codeEditor").value = getEditorCode(selected);
  updateEditorGutter();
  const harness = getHarness(selected);
  $("#testOutput").textContent = harness
    ? `${harness.tests.length} sample tests ready. Implement Solution.${harness.fn}(...) and press Run tests.`
    : "No built-in test harness for this item yet. You can still write notes or code here.";
  renderCodexPrompt();
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeForCompare(value, unordered) {
  if (!unordered) return value;
  return clone(value).map((item) => JSON.stringify(item)).sort();
}

function deepEqual(actual, expected, unordered = false) {
  return JSON.stringify(normalizeForCompare(actual, unordered)) === JSON.stringify(normalizeForCompare(expected, unordered));
}

function formatValue(value) {
  return typeof value === "string" ? `"${value}"` : JSON.stringify(value);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function runSelectedTests() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const harness = getHarness(selected);
  const output = $("#testOutput");
  if (!harness) {
    output.textContent = "This problem does not have a built-in Python runner yet. Add one in app.js or use the editor as a scratchpad.";
    output.className = "test-output warn";
    return;
  }

  const code = $("#codeEditor").value;
  const key = problemId(selected);
  state.codeByProblem[key] = code;
  saveState();

  output.textContent = "Running Python tests...";
  output.className = "test-output neutral";

  let payload;
  try {
    const response = await fetch("/run-python", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code,
        fn: harness.fn,
        tests: harness.tests
      })
    });
    payload = await response.json();
  } catch (error) {
    output.textContent = `Could not reach the local Python runner. Start the app with python3 server.py instead of a static file/server. ${error.message}`;
    output.className = "test-output fail";
    return;
  }

  if (!payload.ok && payload.error) {
    output.textContent = payload.error;
    output.className = "test-output fail";
    renderCodexPrompt();
    return;
  }

  const results = payload.results || [];

  const passed = results.filter((result) => result.pass).length;
  output.className = `test-output ${passed === results.length ? "pass" : "fail"}`;
  output.innerHTML = `
    <strong>${passed}/${results.length} tests passed</strong>
    ${results.map((result) => `
      <div class="test-case ${result.pass ? "pass" : "fail"}">
        <span>${result.pass ? "PASS" : "FAIL"} ${result.index}</span>
        ${result.error ? `<code>${escapeHtml(result.error)}</code>` : `<code>expected ${escapeHtml(formatValue(result.expected))} · got ${escapeHtml(formatValue(result.actual))}</code>`}
      </div>
    `).join("")}
  `;
  renderCodexPrompt();
}

function animateVisual() {
  if (visualTimerId) {
    stopVisualPlayback();
    renderVisualModel();
    return;
  }
  setVisualStep(1);
  visualTimerId = window.setInterval(() => setVisualStep(1), 1400);
  renderVisualModel();
}

function buildCodexPrompt() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const visual = visualModels[inferVisualKey(selected)];
  const question = $("#codexQuestion")?.value.trim() || "Help me debug or improve this solution.";
  const code = $("#codeEditor")?.value || getEditorCode(selected);
  const testOutput = $("#testOutput")?.innerText || "";
  return [
    `Problem: ${selected}`,
    `Pattern: ${visual.pattern} - ${visual.title}`,
    `Question: ${question}`,
    "",
    "My code:",
    "```python",
    code,
    "```",
    "",
    "Latest test output:",
    testOutput || "No tests run yet.",
    "",
    "Please explain visually and step by step. Focus on the invariant, edge cases, and complexity."
  ].join("\n");
}

function renderCodexPrompt() {
  const preview = $("#codexPromptPreview");
  if (!preview) return;
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const visual = visualModels[inferVisualKey(selected)];
  preview.textContent = `Ready to ask about ${selected}. Context will include ${visual.pattern}, your code, and latest test output.`;
}

async function copyCodexPrompt() {
  const prompt = buildCodexPrompt();
  try {
    await navigator.clipboard.writeText(prompt);
    $("#copyCodexPrompt").textContent = "Copied";
    window.setTimeout(() => ($("#copyCodexPrompt").textContent = "Copy prompt"), 1200);
  } catch {
    window.prompt("Copy this prompt into Codex:", prompt);
  }
}

function renderPhaseTabs() {
  const tabs = $("#phaseTabs");
  tabs.innerHTML = "";
  allPhases().forEach((phase, index) => {
    const score = getPhaseScore(phase);
    const button = document.createElement("button");
    button.className = `phase-tab${index === state.activePhase ? " active" : ""}`;
    button.innerHTML = `<span>${phase.date}<small>${phase.title}</small></span><strong>${score.percent}%</strong>`;
    button.addEventListener("click", () => {
      state.activePhase = index;
      const day = getActiveDay();
      if (day.tasks[0]) setSelectedProblem(day.tasks[0]);
      saveState();
      render();
    });
    tabs.appendChild(button);
  });
}

function renderDayTabs() {
  const phase = getActivePhase();
  const tabs = $("#dayTabs");
  tabs.innerHTML = "";
  phase.days.forEach((day, index) => {
    const button = document.createElement("button");
    button.className = `day-button${index === (state.activeDayByPhase[phase.id] || 0) ? " active" : ""}`;
    button.textContent = day.label;
    button.setAttribute("role", "tab");
    button.addEventListener("click", () => {
      state.activeDayByPhase[phase.id] = index;
      if (day.tasks[0]) setSelectedProblem(day.tasks[0]);
      saveState();
      render();
    });
    tabs.appendChild(button);
  });
}

function renderDay() {
  const day = getActiveDay();
  $("#dayTime").textContent = day.time;
  $("#dayTitle").textContent = day.title;
  $("#dayDate").textContent = day.date;
  $("#dayFocus").textContent = day.focus;
  const list = $("#taskList");
  list.innerHTML = "";
  day.tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `check-row${isProblemDone(task) ? " done" : ""}${state.selectedProblem === task ? " selected" : ""}`;
    item.innerHTML = `<input type="checkbox" ${isProblemDone(task) ? "checked" : ""} aria-label="${task}"><button type="button">${task}</button>`;
    item.querySelector("input").addEventListener("change", (event) => {
      state.progress[problemId(task)] = event.target.checked;
      saveState();
      render();
    });
    item.querySelector("button").addEventListener("click", () => setSelectedProblem(task));
    list.appendChild(item);
  });
}

function renderFocus() {
  const strip = $("#focusStrip");
  strip.innerHTML = "";
  getActivePhase().focus.forEach((focus) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = focus;
    strip.appendChild(chip);
  });
}

function renderProblemList() {
  const list = $("#problemList");
  list.innerHTML = "";
  getProblems(getActivePhase()).forEach((item) => {
    const row = document.createElement("label");
    row.className = `problem-row${state.selectedProblem === item.problem ? " selected" : ""}`;
    row.innerHTML = `
      <input type="checkbox" ${isProblemDone(item.problem) ? "checked" : ""} aria-label="${item.problem}">
      <span>
        <strong>${item.problem}</strong>
        <small>${item.title}</small>
      </span>
      <button type="button" class="text-button">Practice</button>
    `;
    row.querySelector("input").addEventListener("change", (event) => {
      state.progress[item.problemId] = event.target.checked;
      saveState();
      render();
    });
    row.querySelector("button").addEventListener("click", () => setSelectedProblem(item.problem));
    list.appendChild(row);
  });
}

function renderCodingPanel() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  if (selected && !state.selectedProblem) setSelectedProblem(selected);
  const selectedId = problemId(selected);
  $("#selectedProblemLabel").textContent = selected || "No problem selected";
  renderProblemBrief();
  renderVisualModel();
  const list = $("#codingSteps");
  list.innerHTML = "";
  codingSteps.forEach((step, index) => {
    const key = `${selectedId}:step:${index}`;
    const item = document.createElement("label");
    item.className = `step-row${state.stepProgress[key] ? " done" : ""}`;
    item.innerHTML = `<input type="checkbox" ${state.stepProgress[key] ? "checked" : ""}><span>${step}</span>`;
    item.querySelector("input").addEventListener("change", (event) => {
      state.stepProgress[key] = event.target.checked;
      saveState();
      renderCodingPanel();
    });
    list.appendChild(item);
  });
  $("#scratchpad").value = state.scratchpads[selectedId] || "";
}

function renderProblemBrief() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const harness = getHarness(selected);
  const brief = problemBriefs[selected] || {
    url: "#",
    goal: "Custom practice item. Add your own problem details in app.js when you want a full built-in brief.",
    input: "Custom input.",
    output: "Custom output.",
    edges: ["Define edge cases before coding."],
    hints: ["Identify the pattern first.", "Write a small test before implementing."]
  };
  $("#problemGoal").textContent = brief.goal;
  $("#problemInput").textContent = brief.input;
  $("#problemOutput").textContent = brief.output;
  const link = $("#leetcodeLink");
  link.href = brief.url;
  link.hidden = brief.url === "#";

  const edges = $("#problemEdges");
  edges.innerHTML = "";
  brief.edges.forEach((edge) => {
    const item = document.createElement("li");
    item.textContent = edge;
    edges.appendChild(item);
  });

  const hints = $("#problemHints");
  hints.innerHTML = "";
  brief.hints.forEach((hint) => {
    const item = document.createElement("li");
    item.textContent = hint;
    hints.appendChild(item);
  });

  const examples = $("#problemExamples");
  examples.innerHTML = "";
  if (!harness) {
    examples.textContent = "No built-in sample tests yet.";
    return;
  }
  harness.tests.forEach((test, index) => {
    const row = document.createElement("div");
    row.className = "example-row";
    row.innerHTML = `
      <span>Example ${index + 1}</span>
      <code>input ${escapeHtml(formatValue(test.args))}</code>
      <code>output ${escapeHtml(formatValue(test.expected))}</code>
    `;
    examples.appendChild(row);
  });
}

function renderPriority() {
  const list = $("#priorityList");
  list.innerHTML = "";
  let done = 0;
  priorityProblems.forEach((problem) => {
    if (isProblemDone(problem)) done += 1;
    const item = document.createElement("li");
    item.className = isProblemDone(problem) ? "done" : "";
    item.innerHTML = `<button type="button">${problem}</button>`;
    item.querySelector("button").addEventListener("click", () => setSelectedProblem(problem));
    list.appendChild(item);
  });
  $("#priorityCount").textContent = `${done}/${priorityProblems.length} done`;
}

function getPhaseScore(phase) {
  const problems = getProblems(phase);
  const done = problems.filter((item) => isProblemDone(item.problem)).length;
  return { done, total: problems.length, percent: problems.length ? Math.round((done / problems.length) * 100) : 0 };
}

function getOverallScore() {
  const problems = allPhases().flatMap((phase) => getProblems(phase));
  const unique = [...new Map(problems.map((item) => [item.problemId, item.problem])).values()];
  const done = unique.filter((problem) => isProblemDone(problem)).length;
  return { done, total: unique.length, percent: unique.length ? Math.round((done / unique.length) * 100) : 0 };
}

function renderProgress() {
  const overall = getOverallScore();
  const phase = getPhaseScore(getActivePhase());
  $("#overallPercent").textContent = `${overall.percent}%`;
  $("#overallBar").style.width = `${overall.percent}%`;
  $("#progressSummary").textContent = `${overall.done} of ${overall.total} problems completed`;
  $("#phaseCompleted").textContent = `${phase.done}/${phase.total}`;
}

function renderTimer() {
  const minutes = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
  const seconds = String(state.timerSeconds % 60).padStart(2, "0");
  $("#timerDisplay").textContent = `${minutes}:${seconds}`;
  const elapsedMinutes = Math.floor((45 * 60 - state.timerSeconds) / 60);
  const container = $("#strategyList");
  container.innerHTML = "";
  strategy.forEach((step) => {
    const item = document.createElement("div");
    item.className = `strategy-step${elapsedMinutes >= step.start && elapsedMinutes < step.end ? " active" : ""}`;
    item.innerHTML = `<strong>${step.start}-${step.end} min: ${step.title}</strong><span>${step.detail}</span>`;
    container.appendChild(item);
  });
}

function startTimer() {
  if (timerId) return;
  timerId = window.setInterval(() => {
    state.timerSeconds = Math.max(0, state.timerSeconds - 1);
    renderTimer();
    if (state.timerSeconds === 0) pauseTimer();
  }, 1000);
}

function pauseTimer() {
  window.clearInterval(timerId);
  timerId = null;
}

function resetTimer() {
  pauseTimer();
  state.timerSeconds = 45 * 60;
  renderTimer();
}

function pickProblem() {
  const problems = getProblems(getActivePhase()).filter((item) => !isProblemDone(item.problem));
  const pool = problems.length ? problems : getProblems(getActivePhase());
  const selected = pool[Math.floor(Math.random() * pool.length)];
  if (selected) setSelectedProblem(selected.problem);
}

function renderPhaseOptions() {
  const select = $("#phaseInput");
  select.innerHTML = "";
  allPhases().forEach((phase) => {
    const option = document.createElement("option");
    option.value = phase.id;
    option.textContent = `${phase.date} - ${phase.title}`;
    select.appendChild(option);
  });
}

function bindEvents() {
  $("#startTimer").addEventListener("click", startTimer);
  $("#pauseTimer").addEventListener("click", pauseTimer);
  $("#resetTimer").addEventListener("click", resetTimer);
  $("#pickProblem").addEventListener("click", pickProblem);
  $("#showAddProblem").addEventListener("click", () => {
    $("#addPanel").hidden = false;
    $("#topicInput").focus();
  });
  $("#hideAddProblem").addEventListener("click", () => {
    $("#addPanel").hidden = true;
  });
  $("#addProblemForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const problem = {
      topic: String(form.get("topic")).trim(),
      name: String(form.get("problem")).trim(),
      focus: String(form.get("focus")).trim(),
      phaseId: String(form.get("phase"))
    };
    if (!problem.topic || !problem.name) return;
    state.customProblems.push(problem);
    setSelectedProblem(problem.name);
    event.currentTarget.reset();
    $("#addPanel").hidden = true;
    saveState();
    render();
  });
  $("#scratchpad").addEventListener("input", (event) => {
    const key = problemId(state.selectedProblem || "");
    if (!key) return;
    state.scratchpads[key] = event.target.value;
    saveState();
  });
  $("#codeEditor").addEventListener("input", (event) => {
    const key = problemId(state.selectedProblem || "");
    if (!key) return;
    state.codeByProblem[key] = event.target.value;
    updateEditorGutter();
    saveState();
    renderCodexPrompt();
  });
  $("#codeEditor").addEventListener("scroll", () => {
    $("#editorGutter").scrollTop = $("#codeEditor").scrollTop;
  });
  $("#runTests").addEventListener("click", runSelectedTests);
  $("#codexQuestion").addEventListener("input", renderCodexPrompt);
  $("#copyCodexPrompt").addEventListener("click", copyCodexPrompt);
  $("#visualPrev").addEventListener("click", () => {
    stopVisualPlayback();
    setVisualStep(-1);
  });
  $("#visualNext").addEventListener("click", () => {
    stopVisualPlayback();
    setVisualStep(1);
  });
  $("#resetCode").addEventListener("click", () => {
    const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
    const harness = getHarness(selected);
    const key = problemId(selected);
    state.codeByProblem[key] = harness ? harness.stub : getEditorCode(selected);
    saveState();
    renderCodeEditor();
  });
  $("#animateVisual").addEventListener("click", animateVisual);
  $("#notes").value = state.notes;
  $("#notes").addEventListener("input", (event) => {
    state.notes = event.target.value;
    saveState();
  });
  $("#clearNotes").addEventListener("click", () => {
    state.notes = "";
    $("#notes").value = "";
    saveState();
  });
  $("#resetProgress").addEventListener("click", () => {
    if (!window.confirm("Reset all progress, custom problems, notes, code, and scratchpads?")) return;
    state = { ...defaultState };
    saveState();
    render();
  });
  $("#exportData").addEventListener("click", async () => {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      $("#exportData").textContent = "Copied";
      window.setTimeout(() => ($("#exportData").textContent = "Export"), 1200);
    } catch {
      window.prompt("Copy your prep data:", payload);
    }
  });
  $("#logoutButton").addEventListener("click", async () => {
    await fetch("/api/logout", { method: "POST" }).catch(() => {});
    window.location.href = "/login.html";
  });
}

function render() {
  const phase = getActivePhase();
  $("#phaseDate").textContent = phase.date;
  $("#phaseTitle").textContent = phase.title;
  $("#phaseSummary").textContent = phase.summary;
  renderPhaseOptions();
  renderPhaseTabs();
  renderDayTabs();
  renderDay();
  renderFocus();
  renderProblemList();
  renderCodingPanel();
  renderCodeEditor();
  renderPriority();
  renderProgress();
  renderTimer();
}

bindEvents();
render();
