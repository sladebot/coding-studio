const STORAGE_KEY = "leetcodeStagedSolver.v1";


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
  hashMap: {
    pattern: "Hash map / frequency table",
    title: "Remember What You Have Seen",
    summary: "Trade space for speed by storing counts, indices, or complements as you scan once.",
    steps: ["Define the lookup key before the loop.", "Update or query the map at the right moment.", "Keep the stored value small: count, index, or grouped list."],
    diagram: `
      <svg viewBox="0 0 360 220" role="img" aria-label="Hash map lookup diagram">
        <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
        <g transform="translate(28 48)">
          <rect class="box keep" x="0" y="0" width="54" height="42"></rect>
          <rect class="box hot" x="64" y="0" width="54" height="42"></rect>
          <rect class="box muted" x="128" y="0" width="54" height="42"></rect>
          <rect class="box muted" x="192" y="0" width="54" height="42"></rect>
          <text class="box-text" x="20" y="27">2</text>
          <text class="box-text" x="84" y="27">7</text>
          <text class="box-text" x="144" y="27">11</text>
          <text class="box-text" x="208" y="27">15</text>
          <text class="label small" x="0" y="64">scan left to right</text>
        </g>
        <path class="arrow" d="M135 116 h72"></path>
        <g transform="translate(218 74)">
          <rect class="box keep" x="0" y="0" width="104" height="30"></rect>
          <rect class="box hot" x="0" y="38" width="104" height="30"></rect>
          <text class="label small" x="10" y="20">2 -> index 0</text>
          <text class="label small" x="10" y="58">need 2 found</text>
        </g>
        <text class="label" x="28" y="160">lookup complement / count / bucket</text>
      </svg>`
  },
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
  if (key === "hashMap") return hashMapFrame(step);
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
  hashMap: [
    ["Choose key", "Decide whether the map stores a complement, frequency, index, or grouped signature."],
    ["Scan", "Read one item at a time and query the map before or after inserting based on the problem."],
    ["Match", "When the needed key exists, use the stored value to build the answer."],
    ["Finish", "Return the accumulated groups, count, or best value after one pass."]
  ],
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

const problemVisualConfigs = {
  "1. Two Sum": {
    key: "hashMap",
    pattern: "Complement hash map",
    title: "Look For the Missing Addend",
    summary: "For each number, compute the complement needed to hit the target and check whether that complement was seen earlier.",
    steps: ["Compute need = target - nums[i].", "Check the seen map before inserting the current value.", "Return the stored index plus the current index when the need exists."],
    frames: [
      ["Need complement", "At 2 with target 9, the missing value is 7.", ["2", "7", "11", "15"], ["target=9", "need=7", "seen={}"]],
      ["Store index", "No 7 yet, so store value 2 at index 0.", ["2", "7", "11", "15"], ["2 -> 0", "target=9"]],
      ["Match", "At 7, need is 2 and the map already has index 0.", ["2", "7", "11", "15"], ["need=2", "seen[2]=0", "answer=[0,1]"]],
      ["Return indices", "Return indices, not values.", ["idx 0", "idx 1"], ["nums[0]=2", "nums[1]=7", "2+7=9"]]
    ]
  },
  "49. Group Anagrams": {
    key: "hashMap",
    pattern: "Signature buckets",
    title: "Group By Canonical Signature",
    summary: "Turn each word into a stable signature, then use that signature as the bucket key for all of its anagrams.",
    steps: ["Choose a signature: sorted word or 26-count tuple.", "Append each string to map[signature].", "Return the bucket values; group order usually does not matter."],
    frames: [
      ["Build signature", "eat, tea, and ate all normalize to aet.", ["eat", "tea", "tan", "ate"], ["eat -> aet", "tea -> aet"]],
      ["Bucket words", "Every equal signature lands in the same array.", ["aet", "ant", "abt"], ["aet: eat, tea", "ant: tan"]],
      ["Add another", "ate joins the existing aet bucket.", ["ate", "aet"], ["aet: eat, tea, ate"]],
      ["Return groups", "The result is the list of grouped bucket values.", ["[eat,tea,ate]", "[tan,nat]", "[bat]"], ["order flexible"]]
    ]
  },
  "217. Contains Duplicate": {
    key: "hashMap",
    pattern: "Seen set",
    title: "Stop On the First Repeat",
    summary: "Scan once and keep a set of values already observed; a second sighting proves a duplicate exists.",
    steps: ["Initialize an empty set.", "For each value, check membership first.", "Return true immediately on repeat; otherwise insert and continue."],
    frames: [
      ["Start set", "The set is empty before reading nums.", ["1", "2", "3", "1"], ["seen={}"]],
      ["Insert uniques", "1, 2, and 3 are inserted once.", ["1", "2", "3"], ["seen={1,2,3}"]],
      ["Repeat found", "The next 1 is already in the set.", ["1", "2", "3", "1"], ["1 in seen", "return true"]],
      ["No repeat path", "If the scan finishes without a hit, return false.", ["1", "2", "3", "4"], ["all unique"]]
    ]
  },
  "242. Valid Anagram": {
    key: "hashMap",
    pattern: "Frequency balance",
    title: "Cancel Character Counts",
    summary: "Two strings are anagrams when every character count balances to zero.",
    steps: ["Reject immediately if lengths differ.", "Increment counts for s and decrement for t.", "Valid when all counts are zero."],
    frames: [
      ["Compare lengths", "Different lengths cannot be anagrams.", ["s", "t"], ["len(s)==len(t)"]],
      ["Count s", "Add every character from the first string.", ["a", "n", "a"], ["a:+2", "n:+1"]],
      ["Subtract t", "Subtract every character from the second string.", ["n", "a", "g"], ["n:0", "a:+1", "g:-1"]],
      ["Check zeroes", "All zero means valid; any nonzero means false.", ["a", "n", "g"], ["all counts == 0?"]]
    ]
  },
  "238. Product of Array Except Self": {
    key: "hashMap",
    pattern: "Prefix and suffix products",
    title: "Multiply Everything Except This Slot",
    summary: "For each index, combine the product to its left with the product to its right without using division.",
    steps: ["First pass writes prefix products into the output.", "Second pass walks from the right with a suffix product.", "Multiply output[i] by the current suffix before updating suffix."],
    frames: [
      ["Prefix pass", "output[i] starts as product of values to the left.", ["1", "2", "3", "4"], ["prefix: 1,1,2,6"]],
      ["Suffix pass", "A right-running product supplies values to the right.", ["1", "2", "3", "4"], ["suffix starts 1"]],
      ["Combine", "At each index: answer = left product * right product.", ["24", "12", "8", "6"], ["no division"]],
      ["Zero-safe", "The two-pass method naturally handles one or more zeroes.", ["-1", "1", "0", "-3", "3"], ["answer: 0,0,9,0,0"]]
    ]
  },
  "347. Top K Frequent Elements": {
    key: "heap",
    pattern: "Frequency table plus top-k selection",
    title: "Count First, Then Keep the Best K",
    summary: "Count each value, then select the k values with highest counts using a heap, buckets, or sorting.",
    steps: ["Build value -> count.", "Choose top-k mechanism: heap, bucket array, or sort.", "Return values, not counts; order usually does not matter."],
    frames: [
      ["Count values", "For [1,1,1,2,2,3], counts are 1->3, 2->2, 3->1.", ["1", "1", "1", "2", "2", "3"], ["1:3", "2:2", "3:1"]],
      ["Rank by count", "The priority is frequency, not numeric value.", ["1:3", "2:2", "3:1"], ["k=2"]],
      ["Keep top k", "Keep the two highest-frequency values.", ["1", "2"], ["answer set"]],
      ["Return values", "Return [1,2] in any accepted order.", ["[1,2]"], ["order flexible"]]
    ]
  },
  "128. Longest Consecutive Sequence": {
    key: "hashMap",
    pattern: "Set starts",
    title: "Only Start at Sequence Heads",
    summary: "Put values into a set, then count forward only from numbers that have no predecessor.",
    steps: ["Build a set for O(1) membership.", "A value starts a sequence only if value - 1 is absent.", "Walk upward and update the best length."],
    frames: [
      ["Make set", "Membership checks need to be constant time.", ["100", "4", "200", "1", "3", "2"], ["set={1,2,3,4,100,200}"]],
      ["Find starts", "1 is a start because 0 is absent; 2 is not because 1 exists.", ["1", "2", "3", "4"], ["start=1"]],
      ["Walk forward", "Count 1,2,3,4 as one consecutive run.", ["1", "2", "3", "4"], ["length=4"]],
      ["Best length", "Compare every run length and return the maximum.", ["4", "100", "200"], ["best=4"]]
    ]
  },
  "36. Valid Sudoku": {
    key: "hashMap",
    pattern: "Row, column, and box sets",
    title: "Track Three Constraints Per Cell",
    summary: "Each filled digit must be unique in its row, column, and 3x3 box.",
    steps: ["Skip dots.", "For each digit, build row, column, and box keys.", "If any key was already seen, the board is invalid."],
    frames: [
      ["Read filled cells", "Dots do not matter; only digits create constraints.", ["5", "3", ".", "7"], ["row 0"]],
      ["Row and column", "Digit 5 claims row 0 and column 0.", ["r0:5", "c0:5"], ["no duplicate"]],
      ["Box key", "The 3x3 box is identified by row//3 and col//3.", ["box 0,0"], ["5 claimed"]],
      ["Duplicate check", "A repeated digit in any row, column, or box returns false.", ["r0:5", "c0:5", "b00:5"], ["all unique?"]]
    ]
  },
  "560. Subarray Sum Equals K": {
    key: "hashMap",
    pattern: "Prefix sum counts",
    title: "Count Prior Prefixes That Complete K",
    summary: "At each index, the number of subarrays ending here equals how many earlier prefix sums equal current_sum - k.",
    steps: ["Start counts with prefix 0 seen once.", "Maintain running prefix sum.", "Add counts[prefix - k] before recording the current prefix."],
    frames: [
      ["Seed prefix 0", "An empty prefix lets subarrays starting at index 0 count correctly.", ["1", "1", "1"], ["counts={0:1}", "k=2"]],
      ["Running sum", "After reading values, current prefix tells total sum so far.", ["1", "1"], ["prefix=2"]],
      ["Lookup prefix-k", "prefix-k is the earlier sum needed to make a k-sum subarray.", ["prefix=2", "prefix-k=0"], ["counts[0]=1"]],
      ["Accumulate answer", "With zeros and negatives, prefix counts can add multiple matches.", ["1", "-1", "0"], ["answer += counts[prefix-k]"]]
    ]
  },
  "152. Maximum Product Subarray": {
    key: "hashMap",
    pattern: "Running max and min products",
    title: "Track Both Extremes",
    summary: "A negative number can turn the smallest product into the largest product, so carry both max-ending-here and min-ending-here.",
    steps: ["At each number, consider x, x * current_max, and x * current_min.", "Update both max and min for subarrays ending here.", "Track the global best max product."],
    frames: [
      ["Initialize", "The first value seeds max, min, and best.", ["2", "3", "-2", "4"], ["max=min=best=2"]],
      ["Positive extends", "3 extends the positive product to 6.", ["2", "3"], ["max=6", "best=6"]],
      ["Negative flips", "-2 can swap the role of max and min.", ["6", "-2"], ["min=-12"]],
      ["Keep global best", "Even if the current max drops, best remains 6 unless beaten later.", ["2", "3", "-2", "4"], ["best=6"]]
    ]
  },
  "118. Pascal's Triangle": {
    key: "hashMap",
    pattern: "Row-by-row construction",
    title: "Build Each Row From the Previous Row",
    summary: "Every interior value is the sum of the two values above it; row edges are always 1.",
    steps: ["Start with [1].", "For each next row, write 1 at both edges.", "Fill interior cells from prev[j-1] + prev[j]."],
    frames: [
      ["Seed", "The first row is [1].", ["1"], ["row 0"]],
      ["Edges", "Every new row starts and ends with 1.", ["1", "_", "1"], ["row 2"]],
      ["Interior sum", "The middle value comes from the two cells above.", ["1", "2", "1"], ["1+1=2"]],
      ["Repeat", "Append rows until numRows is reached.", ["1", "3", "3", "1"], ["next row"]]
    ]
  },
  "169. Majority Element": {
    key: "hashMap",
    pattern: "Boyer-Moore vote",
    title: "Cancel Different Values",
    summary: "Because the majority appears more than half the time, pairing it against different values cannot fully cancel it.",
    steps: ["Keep a candidate and count.", "If count is 0, choose the current number as candidate.", "Increment on same value and decrement on different value."],
    frames: [
      ["Choose candidate", "Start with the first number as candidate.", ["2", "2", "1", "1", "1", "2", "2"], ["cand=2", "count=1"]],
      ["Same value", "Same as candidate increments count.", ["2", "2"], ["count=2"]],
      ["Different value", "Different values cancel one vote.", ["2", "1"], ["count--"]],
      ["Survivor", "The remaining candidate is the majority.", ["2"], ["return candidate"]]
    ]
  },
  "229. Majority Element II": {
    key: "hashMap",
    pattern: "Two-candidate voting",
    title: "At Most Two Values Can Exceed n/3",
    summary: "Track two candidates because no more than two numbers can appear more than n/3 times.",
    steps: ["Maintain candidate1/count1 and candidate2/count2.", "Match candidates first, then fill empty slots.", "When a third distinct value appears, decrement both counts and verify at the end."],
    frames: [
      ["Two slots", "There can be only two majority-over-n/3 candidates.", ["cand1", "cand2"], ["n/3 rule"]],
      ["Fill slots", "New values claim empty candidate slots.", ["3", "2", "3"], ["cand1=3", "cand2=2"]],
      ["Cancel third", "A third value decrements both counts.", ["3", "2", "1"], ["count1--", "count2--"]],
      ["Verify", "Second pass counts candidates before returning.", ["cand1", "cand2"], ["> n/3?"]]
    ]
  },
  "73. Set Matrix Zeroes": {
    key: "bfsGrid",
    pattern: "Matrix marker rows and columns",
    title: "Mark First, Then Zero",
    summary: "A zero cell forces its entire row and column to zero, but marker state must not corrupt the scan.",
    steps: ["Record which rows and columns contain zero.", "Use first row/column as markers for O(1) space when optimizing.", "Apply zeroes in a second pass."],
    frames: [
      ["Find zero", "A zero at (r,c) marks row r and column c.", ["1", "0", "3"], ["row r", "col c"]],
      ["Mark", "Use marker arrays or first row/column.", ["r2", "c1"], ["do not zero yet"]],
      ["Apply rows", "Every marked row becomes zero.", ["0", "0", "0"], ["row marked"]],
      ["Apply columns", "Every marked column becomes zero.", ["col c"], ["final matrix"]]
    ]
  },
  "54. Spiral Matrix": {
    key: "bfsGrid",
    pattern: "Shrinking matrix boundaries",
    title: "Walk the Outer Ring, Then Shrink",
    summary: "Maintain top, bottom, left, and right boundaries and traverse one ring at a time in clockwise order.",
    steps: ["Traverse top row left to right.", "Traverse right column, bottom row, and left column if still valid.", "Move all four boundaries inward and repeat."],
    frames: [
      ["Top edge", "Read the current top row from left to right.", ["top", "right", "bottom", "left"], ["top++ after"]],
      ["Right edge", "Read the current right column top to bottom.", ["right col"], ["right-- after"]],
      ["Bottom and left", "Read bottom and left only when boundaries still cross valid cells.", ["bottom", "left"], ["guard duplicates"]],
      ["Shrink ring", "Move boundaries inward for the next ring.", ["top+1", "bottom-1", "left+1", "right-1"], ["repeat"]]
    ]
  },
  "48. Rotate Image": {
    key: "bfsGrid",
    pattern: "Transpose then reverse",
    title: "Rotate In Place by Swapping Geometry",
    summary: "A 90-degree clockwise rotation can be done by transposing the matrix and then reversing each row.",
    steps: ["Swap matrix[i][j] with matrix[j][i] across the diagonal.", "Reverse every row.", "Avoid allocating a second matrix for the in-place version."],
    frames: [
      ["Original", "Think in terms of coordinates moving to new positions.", ["(r,c)", "->", "(c,n-1-r)"], ["90 deg"]],
      ["Transpose", "Swap across the main diagonal.", ["matrix[i][j]", "matrix[j][i]"], ["diagonal"]],
      ["Reverse rows", "Reverse each row after transpose.", ["row", "reversed"], ["clockwise"]],
      ["In place", "All swaps happen inside the original matrix.", ["O(1) extra"], ["done"]]
    ]
  },
  "380. Insert Delete GetRandom O(1)": {
    key: "hashMap",
    pattern: "Array plus index map",
    title: "Use an Array for Random and a Map for Deletes",
    summary: "The list gives O(1) random access; the map gives each value's index so delete can swap with the last element.",
    steps: ["Insert appends to the list and stores value -> index.", "Remove swaps the target with the last element, updates the moved index, then pops.", "getRandom picks a random list index."],
    frames: [
      ["Insert", "Append value and store its index.", ["list: [4,7]", "map: 4->0"], ["O(1)"]],
      ["Find delete", "Map locates the value to remove.", ["remove 4", "idx=0"], ["swap target"]],
      ["Swap with last", "Move last value into removed slot and update its map entry.", ["7 -> idx 0"], ["pop last"]],
      ["Random", "Choose a random index from the compact list.", ["rand idx"], ["return list[i]"]]
    ]
  },
  "41. First Missing Positive": {
    key: "hashMap",
    pattern: "Cyclic placement",
    title: "Put Each Positive in Its Home Index",
    summary: "For n numbers, the first missing positive must be in 1..n+1, so place value x at index x-1 when possible.",
    steps: ["Ignore values outside 1..n.", "While nums[i] belongs elsewhere, swap it into nums[x-1].", "First index where nums[i] != i+1 reveals the answer."],
    frames: [
      ["Home index", "Value x belongs at index x-1.", ["3", "4", "-1", "1"], ["3 -> idx 2"]],
      ["Swap into place", "Keep swapping until current value is invalid or already home.", ["1", "-1", "3", "4"], ["while loop"]],
      ["Scan", "After placement, scan from left.", ["1", "-1", "3", "4"], ["idx 1 missing 2"]],
      ["Return", "If all 1..n are present, answer is n+1.", ["1", "2", "3"], ["return 4"]]
    ]
  },
  "523. Continuous Subarray Sum": {
    key: "hashMap",
    pattern: "Prefix remainder map",
    title: "Same Remainder Means Divisible Window",
    summary: "If two prefix sums have the same remainder modulo k, the subarray between them sums to a multiple of k.",
    steps: ["Store earliest index for each prefix_sum % k.", "When the same remainder appears again, check length at least 2.", "Seed remainder 0 at index -1."],
    frames: [
      ["Seed remainder", "Remainder 0 at index -1 handles prefixes divisible by k.", ["rem 0 -> -1"], ["k=6"]],
      ["Track remainder", "Compute running_sum % k at each index.", ["23", "2", "4"], ["sum=29", "rem=5"]],
      ["Match remainder", "A repeated remainder means the middle subarray is divisible by k.", ["rem 5"], ["length >= 2?"]],
      ["Return true", "Return once a repeated remainder has enough distance.", ["2", "4"], ["sum=6"]]
    ]
  },
  "271. Encode and Decode Strings": {
    key: "hashMap",
    pattern: "Length-prefixed encoding",
    title: "Store Boundaries Explicitly",
    summary: "Use each string's length plus a delimiter so arbitrary characters inside the string cannot break decoding.",
    steps: ["Encode each string as length + delimiter + content.", "During decode, parse digits until delimiter.", "Read exactly length characters, then continue."],
    frames: [
      ["Encode length", "The length tells decode where the string ends.", ["lint", "code"], ["4#lint"]],
      ["Delimiter", "The delimiter separates length metadata from content.", ["4", "#", "lint"], ["safe boundary"]],
      ["Decode exact", "Read exactly length characters after the delimiter.", ["4#lint"], ["take 4 chars"]],
      ["Continue", "Move pointer to the next encoded segment.", ["4#lint4#code"], ["next segment"]]
    ]
  }
};

function getAnimation(key) {
  const frames = animationCopy[key] || animationCopy.bfsGrid;
  return frames.map(([title, note], index) => ({
    title,
    note,
    diagram: frameSvg(key, index)
  }));
}

function getVisualFrames(visual) {
  if (visual.frames?.length) {
    return visual.frames.map(([title, note, cells, facts], index) => ({
      title,
      note,
      diagram: statementFrameSvg(visual, index, cells, facts)
    }));
  }
  return getAnimation(visual.key);
}

function svgShortText(value, max = 18) {
  const text = String(value || "");
  return text.length > max ? `${text.slice(0, Math.max(max - 1, 1))}…` : text;
}

function statementFrameSvg(visual, index, cells = [], facts = []) {
  const safeCells = cells.length ? cells : [visual.pattern, visual.title];
  const safeFacts = facts.length ? facts : visual.steps.slice(0, 3);
  const cellWidth = Math.min(72, Math.max(46, Math.floor(220 / Math.max(safeCells.length, 1))));
  const cellMarkup = safeCells.slice(0, 6).map((label, cellIndex) => {
    const cls = cellIndex === Math.min(index, safeCells.length - 1) ? "active-step" : cellIndex < index ? "seen-step" : "pending-step";
    const x = cellIndex * (cellWidth + 6);
    return `<rect class="box ${cls}" x="${x}" y="0" width="${cellWidth}" height="42" rx="7"></rect><text class="label small" x="${x + cellWidth / 2}" y="26" text-anchor="middle">${escapeHtml(svgShortText(label, Math.max(5, Math.floor(cellWidth / 6))))}</text>`;
  }).join("");
  const factMarkup = safeFacts.slice(0, 4).map((fact, factIndex) => {
    const cls = factIndex <= index ? "keep" : "muted";
    return `<rect class="box ${cls}" x="0" y="${factIndex * 34}" width="122" height="28" rx="6"></rect><text class="label small" x="10" y="${factIndex * 34 + 19}">${escapeHtml(svgShortText(fact, 15))}</text>`;
  }).join("");
  const title = svgShortText(visual.title, 28);
  const pattern = svgShortText(visual.pattern, 34);
  return `<svg viewBox="0 0 360 220" role="img" aria-label="${escapeHtml(visual.title)} visual explanation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <text class="label" x="24" y="34">${escapeHtml(title)}</text>
    <g transform="translate(24 76)">${cellMarkup}</g>
    <path class="arrow" d="M160 140 h34"></path>
    <g transform="translate(210 58)">${factMarkup}</g>
    <text class="label small" x="24" y="174">${escapeHtml(pattern)}</text>
  </svg>`;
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

function hashMapFrame(step) {
  const active = Math.min(step, 3);
  const values = ["2", "7", "11", "15"].map((value, index) => {
    const cls = index === active ? "active-step" : index < active ? "seen-step" : "pending-step";
    return `<rect class="box ${cls}" x="${index * 58}" y="0" width="48" height="40"></rect><text class="box-text" x="${index * 58 + 17}" y="26">${value}</text>`;
  }).join("");
  const rows = [
    ["2", "0"],
    ["7", "1"],
    ["key", "value"]
  ].map(([left, right], index) => {
    const cls = index < active ? "keep" : index === active ? "hot" : "muted";
    return `<rect class="box ${cls}" x="0" y="${index * 34}" width="106" height="28"></rect><text class="label small" x="10" y="${index * 34 + 19}">${left} -> ${right}</text>`;
  }).join("");
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Iterative hash map animation">
    <rect class="svg-bg" x="0" y="0" width="360" height="220" rx="12"></rect>
    <g transform="translate(28 52)">${values}</g>
    <path class="arrow" d="M150 118 h48"></path>
    <g transform="translate(214 58)">${rows}</g>
    <text class="label" x="28" y="34">scan once, store useful facts</text>
    <text class="label small" x="28" y="160">query before insert when matching a complement</text>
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
  "1. Two Sum": {
    fn: "twoSum",
    stub: `from typing import List\n\nclass Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Return indices of the two numbers that add up to target.\n        pass\n`,
    tests: [
      { args: [[2,7,11,15], 9], expected: [0,1], unordered: true },
      { args: [[3,2,4], 6], expected: [1,2], unordered: true },
      { args: [[3,3], 6], expected: [0,1], unordered: true }
    ]
  },
  "49. Group Anagrams": {
    fn: "groupAnagrams",
    stub: `from typing import List\n\nclass Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        # Return groups of strings that are anagrams of each other.\n        pass\n`,
    tests: [
      { args: [["eat","tea","tan","ate","nat","bat"]], expected: [["bat"],["nat","tan"],["ate","eat","tea"]], unordered: true },
      { args: [[""]], expected: [[""]], unordered: true },
      { args: [["a"]], expected: [["a"]], unordered: true }
    ]
  },
  "217. Contains Duplicate": {
    fn: "containsDuplicate",
    stub: `from typing import List\n\nclass Solution:\n    def containsDuplicate(self, nums: List[int]) -> bool:\n        # Return True if any value appears at least twice.\n        pass\n`,
    tests: [
      { args: [[1,2,3,1]], expected: true },
      { args: [[1,2,3,4]], expected: false },
      { args: [[1,1,1,3,3,4,3,2,4,2]], expected: true }
    ]
  },
  "242. Valid Anagram": {
    fn: "isAnagram",
    stub: `class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        # Return True if t is an anagram of s.\n        pass\n`,
    tests: [
      { args: ["anagram", "nagaram"], expected: true },
      { args: ["rat", "car"], expected: false },
      { args: ["aacc", "ccac"], expected: false }
    ]
  },
  "238. Product of Array Except Self": {
    fn: "productExceptSelf",
    stub: `from typing import List\n\nclass Solution:\n    def productExceptSelf(self, nums: List[int]) -> List[int]:\n        # Return products except self without using division.\n        pass\n`,
    tests: [
      { args: [[1,2,3,4]], expected: [24,12,8,6] },
      { args: [[-1,1,0,-3,3]], expected: [0,0,9,0,0] },
      { args: [[0,0]], expected: [0,0] }
    ]
  },
  "347. Top K Frequent Elements": {
    fn: "topKFrequent",
    stub: `from typing import List\n\nclass Solution:\n    def topKFrequent(self, nums: List[int], k: int) -> List[int]:\n        # Return the k most frequent elements in any order.\n        pass\n`,
    tests: [
      { args: [[1,1,1,2,2,3], 2], expected: [1,2], unordered: true },
      { args: [[1], 1], expected: [1], unordered: true },
      { args: [[4,1,-1,2,-1,2,3], 2], expected: [-1,2], unordered: true }
    ]
  },
  "128. Longest Consecutive Sequence": {
    fn: "longestConsecutive",
    stub: `from typing import List\n\nclass Solution:\n    def longestConsecutive(self, nums: List[int]) -> int:\n        # Return length of the longest consecutive value sequence.\n        pass\n`,
    tests: [
      { args: [[100,4,200,1,3,2]], expected: 4 },
      { args: [[0,3,7,2,5,8,4,6,0,1]], expected: 9 },
      { args: [[]], expected: 0 }
    ]
  },
  "36. Valid Sudoku": {
    fn: "isValidSudoku",
    stub: `from typing import List\n\nclass Solution:\n    def isValidSudoku(self, board: List[List[str]]) -> bool:\n        # Return True if rows, columns, and 3x3 boxes contain no duplicates.\n        pass\n`,
    tests: [
      { args: [[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]], expected: true },
      { args: [[["8","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]], expected: false }
    ]
  },
  "560. Subarray Sum Equals K": {
    fn: "subarraySum",
    stub: `from typing import List\n\nclass Solution:\n    def subarraySum(self, nums: List[int], k: int) -> int:\n        # Return the number of continuous subarrays whose sum equals k.\n        pass\n`,
    tests: [
      { args: [[1,1,1], 2], expected: 2 },
      { args: [[1,2,3], 3], expected: 2 },
      { args: [[1,-1,0], 0], expected: 3 },
      { args: [[0,0,0,0,0], 0], expected: 15 }
    ]
  },
  "152. Maximum Product Subarray": {
    fn: "maxProduct",
    stub: `from typing import List\n\nclass Solution:\n    def maxProduct(self, nums: List[int]) -> int:\n        # Return the maximum product of a contiguous non-empty subarray.\n        pass\n`,
    tests: [
      { args: [[2,3,-2,4]], expected: 6 },
      { args: [[-2,0,-1]], expected: 0 },
      { args: [[-2,3,-4]], expected: 24 },
      { args: [[0,2]], expected: 2 }
    ]
  },
  "118. Pascal's Triangle": {
    fn: "generate",
    stub: `from typing import List\n\nclass Solution:\n    def generate(self, numRows: int) -> List[List[int]]:\n        # Return the first numRows of Pascal's triangle.\n        pass\n`,
    tests: [
      { args: [1], expected: [[1]] },
      { args: [5], expected: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]] }
    ]
  },
  "169. Majority Element": {
    fn: "majorityElement",
    stub: `from typing import List\n\nclass Solution:\n    def majorityElement(self, nums: List[int]) -> int:\n        # Return the element that appears more than floor(n / 2) times.\n        pass\n`,
    tests: [
      { args: [[3,2,3]], expected: 3 },
      { args: [[2,2,1,1,1,2,2]], expected: 2 }
    ]
  },
  "229. Majority Element II": {
    fn: "majorityElement",
    stub: `from typing import List\n\nclass Solution:\n    def majorityElement(self, nums: List[int]) -> List[int]:\n        # Return all elements that appear more than floor(n / 3) times.\n        pass\n`,
    tests: [
      { args: [[3,2,3]], expected: [3], unordered: true },
      { args: [[1]], expected: [1], unordered: true },
      { args: [[1,2]], expected: [1,2], unordered: true }
    ]
  },
  "73. Set Matrix Zeroes": {
    fn: "setZeroes",
    stub: `from typing import List\n\nclass Solution:\n    def setZeroes(self, matrix: List[List[int]]) -> None:\n        # Modify matrix in-place so rows and columns containing a 0 become all 0.\n        pass\n`,
    tests: [
      { args: [[[1,1,1],[1,0,1],[1,1,1]]], expected: [[1,0,1],[0,0,0],[1,0,1]], mutatesArg: 0 },
      { args: [[[0,1,2,0],[3,4,5,2],[1,3,1,5]]], expected: [[0,0,0,0],[0,4,5,0],[0,3,1,0]], mutatesArg: 0 }
    ]
  },
  "54. Spiral Matrix": {
    fn: "spiralOrder",
    stub: `from typing import List\n\nclass Solution:\n    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:\n        # Return all matrix values in clockwise spiral order.\n        pass\n`,
    tests: [
      { args: [[[1,2,3],[4,5,6],[7,8,9]]], expected: [1,2,3,6,9,8,7,4,5] },
      { args: [[[1,2,3,4],[5,6,7,8],[9,10,11,12]]], expected: [1,2,3,4,8,12,11,10,9,5,6,7] }
    ]
  },
  "48. Rotate Image": {
    fn: "rotate",
    stub: `from typing import List\n\nclass Solution:\n    def rotate(self, matrix: List[List[int]]) -> None:\n        # Rotate matrix 90 degrees clockwise in-place.\n        pass\n`,
    tests: [
      { args: [[[1,2,3],[4,5,6],[7,8,9]]], expected: [[7,4,1],[8,5,2],[9,6,3]], mutatesArg: 0 },
      { args: [[[5,1,9,11],[2,4,8,10],[13,3,6,7],[15,14,12,16]]], expected: [[15,13,2,5],[14,3,4,1],[12,6,8,9],[16,7,10,11]], mutatesArg: 0 }
    ]
  },
  "380. Insert Delete GetRandom O(1)": {
    className: "RandomizedSet",
    stub: `import random\n\nclass RandomizedSet:\n    def __init__(self):\n        # Initialize your data structure here.\n        pass\n\n    def insert(self, val: int) -> bool:\n        pass\n\n    def remove(self, val: int) -> bool:\n        pass\n\n    def getRandom(self) -> int:\n        pass\n`,
    tests: [
      {
        operations: ["RandomizedSet", "insert", "remove", "insert", "getRandom", "remove", "insert", "getRandom"],
        args: [[], [1], [2], [2], [], [1], [2], []],
        expected: [null, true, false, true, 2, true, false, 2]
      }
    ]
  },
  "41. First Missing Positive": {
    fn: "firstMissingPositive",
    stub: `from typing import List\n\nclass Solution:\n    def firstMissingPositive(self, nums: List[int]) -> int:\n        # Return the smallest missing positive integer.\n        pass\n`,
    tests: [
      { args: [[1,2,0]], expected: 3 },
      { args: [[3,4,-1,1]], expected: 2 },
      { args: [[7,8,9,11,12]], expected: 1 }
    ]
  },
  "523. Continuous Subarray Sum": {
    fn: "checkSubarraySum",
    stub: `from typing import List\n\nclass Solution:\n    def checkSubarraySum(self, nums: List[int], k: int) -> bool:\n        # Return True if a length >= 2 subarray sum is a multiple of k.\n        pass\n`,
    tests: [
      { args: [[23,2,4,6,7], 6], expected: true },
      { args: [[23,2,6,4,7], 6], expected: true },
      { args: [[23,2,6,4,7], 13], expected: false }
    ]
  },
  "271. Encode and Decode Strings": {
    className: "Codec",
    stub: `from typing import List\n\nclass Codec:\n    def encode(self, strs: List[str]) -> str:\n        # Encodes a list of strings to a single string.\n        pass\n\n    def decode(self, s: str) -> List[str]:\n        # Decodes a single string to a list of strings.\n        pass\n`,
    tests: [
      {
        operations: ["Codec", "encode", "decode"],
        args: [[], [["lint","code","love","you"]], ["__PREV__"]],
        expected: [null, "__ANY__", ["lint","code","love","you"]]
      },
      {
        operations: ["Codec", "encode", "decode"],
        args: [[], [["","a#b","unicode"]], ["__PREV__"]],
        expected: [null, "__ANY__", ["","a#b","unicode"]]
      }
    ]
  },
  "990. Satisfiability of Equality Equations": {
    fn: "equationsPossible",
    stub: `from typing import List\n\nclass Solution:\n    def equationsPossible(self, equations: List[str]) -> bool:\n        # Return True if all equality and inequality equations can be satisfied.\n        pass\n`,
    tests: [
      { args: [["a==b","b!=a"]], expected: false },
      { args: [["b==a","a==b"]], expected: true },
      { args: [["a==b","b==c","a==c"]], expected: true },
      { args: [["a==b","b!=c","c==a"]], expected: false }
    ]
  },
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

function leetcodeSlug(title) {
  return String(title || "")
    .replace(/^\d+\.\s*/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function leetcodeUrl(title) {
  const slug = leetcodeSlug(title);
  return slug ? `https://leetcode.com/problems/${slug}/` : "";
}

function lc(title, difficulty, topic, focus = "") {
  return {
    title,
    difficulty,
    topic,
    url: problemBriefs[title]?.url || leetcodeUrl(title),
    focus: focus || `Practice the ${topic} pattern and explain complexity clearly.`,
    frequency: null,
    frequencyLabel: "Not sourced",
    companies: [],
    source: "Curated seed list; measured frequency and company tags not attached."
  };
}

function buildStageOneHundredTemplate() {
  const stageOneGroups = [
    {
      title: "Stage 1A: Arrays + Hashing",
      focus: "Use maps, sets, prefix sums, and array invariants before nested loops.",
      topic: "Arrays / Hashing",
      problems: [
        lc("1. Two Sum", "Easy", "Arrays / Hashing"),
        lc("49. Group Anagrams", "Medium", "Arrays / Hashing"),
        lc("217. Contains Duplicate", "Easy", "Arrays / Hashing"),
        lc("242. Valid Anagram", "Easy", "Arrays / Hashing"),
        lc("238. Product of Array Except Self", "Medium", "Arrays / Hashing"),
        lc("347. Top K Frequent Elements", "Medium", "Arrays / Hashing"),
        lc("128. Longest Consecutive Sequence", "Medium", "Arrays / Hashing"),
        lc("36. Valid Sudoku", "Medium", "Arrays / Hashing"),
        lc("560. Subarray Sum Equals K", "Medium", "Arrays / Hashing"),
        lc("152. Maximum Product Subarray", "Medium", "Arrays / Hashing")
      ]
    },
    {
      title: "Stage 1B: Two Pointers + Intervals",
      focus: "Sort when useful, maintain left/right meaning, and merge intervals against the current boundary.",
      topic: "Two Pointers / Intervals",
      problems: [
        lc("125. Valid Palindrome", "Easy", "Two Pointers"),
        lc("167. Two Sum II - Input Array Is Sorted", "Medium", "Two Pointers"),
        lc("15. 3Sum", "Medium", "Two Pointers"),
        lc("11. Container With Most Water", "Medium", "Two Pointers"),
        lc("42. Trapping Rain Water", "Hard", "Two Pointers"),
        lc("56. Merge Intervals", "Medium", "Intervals"),
        lc("57. Insert Interval", "Medium", "Intervals"),
        lc("435. Non-overlapping Intervals", "Medium", "Intervals"),
        lc("986. Interval List Intersections", "Medium", "Intervals"),
        lc("189. Rotate Array", "Medium", "Arrays")
      ]
    },
    {
      title: "Stage 1C: Sliding Window + Strings",
      focus: "Grow, shrink, and record only when the window satisfies the invariant.",
      topic: "Sliding Window / Strings",
      problems: [
        lc("3. Longest Substring Without Repeating Characters", "Medium", "Sliding Window"),
        lc("424. Longest Repeating Character Replacement", "Medium", "Sliding Window"),
        lc("76. Minimum Window Substring", "Hard", "Sliding Window"),
        lc("567. Permutation in String", "Medium", "Sliding Window"),
        lc("438. Find All Anagrams in a String", "Medium", "Sliding Window"),
        lc("209. Minimum Size Subarray Sum", "Medium", "Sliding Window"),
        lc("239. Sliding Window Maximum", "Hard", "Sliding Window"),
        lc("5. Longest Palindromic Substring", "Medium", "Strings"),
        lc("647. Palindromic Substrings", "Medium", "Strings"),
        lc("394. Decode String", "Medium", "Strings")
      ]
    },
    {
      title: "Stage 1D: Stack + Binary Search",
      focus: "Use stack state for nearest/paired relationships and binary search for ordered decisions.",
      topic: "Stack / Binary Search",
      problems: [
        lc("20. Valid Parentheses", "Easy", "Stack"),
        lc("155. Min Stack", "Medium", "Stack"),
        lc("150. Evaluate Reverse Polish Notation", "Medium", "Stack"),
        lc("22. Generate Parentheses", "Medium", "Stack"),
        lc("739. Daily Temperatures", "Medium", "Stack"),
        lc("853. Car Fleet", "Medium", "Stack"),
        lc("84. Largest Rectangle in Histogram", "Hard", "Stack"),
        lc("704. Binary Search", "Easy", "Binary Search"),
        lc("34. Find First and Last Position of Element", "Medium", "Binary Search"),
        lc("875. Koko Eating Bananas", "Medium", "Binary Search")
      ]
    },
    {
      title: "Stage 1E: Linked Lists",
      focus: "Use dummy nodes, slow/fast pointers, and pointer rewiring without losing references.",
      topic: "Linked List",
      problems: [
        lc("206. Reverse Linked List", "Easy", "Linked List"),
        lc("21. Merge Two Sorted Lists", "Easy", "Linked List"),
        lc("141. Linked List Cycle", "Easy", "Linked List"),
        lc("143. Reorder List", "Medium", "Linked List"),
        lc("19. Remove Nth Node From End of List", "Medium", "Linked List"),
        lc("23. Merge k Sorted Lists", "Hard", "Linked List"),
        lc("2. Add Two Numbers", "Medium", "Linked List"),
        lc("138. Copy List with Random Pointer", "Medium", "Linked List"),
        lc("25. Reverse Nodes in k-Group", "Hard", "Linked List"),
        lc("146. LRU Cache", "Medium", "Linked List")
      ]
    },
    {
      title: "Stage 1F: Trees",
      focus: "Name what each recursive call returns and when level-order traversal is simpler.",
      topic: "Trees",
      problems: [
        lc("226. Invert Binary Tree", "Easy", "Trees"),
        lc("104. Maximum Depth of Binary Tree", "Easy", "Trees"),
        lc("543. Diameter of Binary Tree", "Easy", "Trees"),
        lc("110. Balanced Binary Tree", "Easy", "Trees"),
        lc("100. Same Tree", "Easy", "Trees"),
        lc("572. Subtree of Another Tree", "Easy", "Trees"),
        lc("235. Lowest Common Ancestor of a Binary Search Tree", "Medium", "Trees"),
        lc("236. Lowest Common Ancestor of a Binary Tree", "Medium", "Trees"),
        lc("102. Binary Tree Level Order Traversal", "Medium", "Trees"),
        lc("199. Binary Tree Right Side View", "Medium", "Trees")
      ]
    },
    {
      title: "Stage 1G: Graphs + BFS",
      focus: "Choose graph representation, start nodes, visited timing, and distance semantics.",
      topic: "Graphs / BFS",
      problems: [
        lc("200. Number of Islands", "Medium", "Graphs / BFS"),
        lc("695. Max Area of Island", "Medium", "Graphs / BFS"),
        lc("133. Clone Graph", "Medium", "Graphs / BFS"),
        lc("994. Rotting Oranges", "Medium", "Graphs / BFS"),
        lc("1091. Shortest Path in Binary Matrix", "Medium", "Graphs / BFS"),
        lc("542. 01 Matrix", "Medium", "Graphs / BFS"),
        lc("207. Course Schedule", "Medium", "Graphs / BFS"),
        lc("210. Course Schedule II", "Medium", "Graphs / BFS"),
        lc("417. Pacific Atlantic Water Flow", "Medium", "Graphs / BFS"),
        lc("127. Word Ladder", "Hard", "Graphs / BFS")
      ]
    },
    {
      title: "Stage 1H: Heap + Backtracking",
      focus: "Pick the priority or search state, then prune repeated or invalid work.",
      topic: "Heap / Backtracking",
      problems: [
        lc("215. Kth Largest Element in an Array", "Medium", "Heap"),
        lc("973. K Closest Points to Origin", "Medium", "Heap"),
        lc("621. Task Scheduler", "Medium", "Heap"),
        lc("295. Find Median from Data Stream", "Hard", "Heap"),
        lc("703. Kth Largest Element in a Stream", "Easy", "Heap"),
        lc("78. Subsets", "Medium", "Backtracking"),
        lc("39. Combination Sum", "Medium", "Backtracking"),
        lc("46. Permutations", "Medium", "Backtracking"),
        lc("79. Word Search", "Medium", "Backtracking"),
        lc("17. Letter Combinations of a Phone Number", "Medium", "Backtracking")
      ]
    },
    {
      title: "Stage 1I: Dynamic Programming",
      focus: "Define state in one sentence, write recurrence, then handle base cases.",
      topic: "Dynamic Programming",
      problems: [
        lc("70. Climbing Stairs", "Easy", "Dynamic Programming"),
        lc("198. House Robber", "Medium", "Dynamic Programming"),
        lc("213. House Robber II", "Medium", "Dynamic Programming"),
        lc("322. Coin Change", "Medium", "Dynamic Programming"),
        lc("300. Longest Increasing Subsequence", "Medium", "Dynamic Programming"),
        lc("139. Word Break", "Medium", "Dynamic Programming"),
        lc("416. Partition Equal Subset Sum", "Medium", "Dynamic Programming"),
        lc("1143. Longest Common Subsequence", "Medium", "Dynamic Programming"),
        lc("62. Unique Paths", "Medium", "Dynamic Programming"),
        lc("64. Minimum Path Sum", "Medium", "Dynamic Programming")
      ]
    },
    {
      title: "Stage 1J: Advanced Mix",
      focus: "Handle design-style data structures, union-find, tries, and harder graph/tree follow-ups.",
      topic: "Advanced Mix",
      problems: [
        lc("208. Implement Trie (Prefix Tree)", "Medium", "Trie"),
        lc("211. Design Add and Search Words Data Structure", "Medium", "Trie"),
        lc("212. Word Search II", "Hard", "Trie"),
        lc("721. Accounts Merge", "Medium", "Union Find"),
        lc("684. Redundant Connection", "Medium", "Union Find"),
        lc("743. Network Delay Time", "Medium", "Graphs / Dijkstra"),
        lc("787. Cheapest Flights Within K Stops", "Medium", "Graphs / Dijkstra"),
        lc("332. Reconstruct Itinerary", "Hard", "Graphs"),
        lc("124. Binary Tree Maximum Path Sum", "Hard", "Trees"),
        lc("4. Median of Two Sorted Arrays", "Hard", "Binary Search")
      ]
    }
  ];

  const stageTwoGroups = [
    {
      title: "Stage 2A: Arrays + Hashing II",
      focus: "Handle matrix transforms, randomization structures, and prefix-sum variants.",
      topic: "Arrays / Hashing",
      problems: [
        lc("118. Pascal's Triangle", "Easy", "Arrays / Hashing"),
        lc("169. Majority Element", "Easy", "Arrays / Hashing"),
        lc("229. Majority Element II", "Medium", "Arrays / Hashing"),
        lc("73. Set Matrix Zeroes", "Medium", "Arrays / Hashing"),
        lc("54. Spiral Matrix", "Medium", "Arrays / Hashing"),
        lc("48. Rotate Image", "Medium", "Arrays / Hashing"),
        lc("380. Insert Delete GetRandom O(1)", "Medium", "Arrays / Hashing"),
        lc("41. First Missing Positive", "Hard", "Arrays / Hashing"),
        lc("523. Continuous Subarray Sum", "Medium", "Arrays / Hashing"),
        lc("271. Encode and Decode Strings", "Medium", "Arrays / Hashing")
      ]
    },
    {
      title: "Stage 2B: Two Pointers + Intervals II",
      focus: "Practice sorted-array moves, in-place edits, and scheduling boundaries.",
      topic: "Two Pointers / Intervals",
      problems: [
        lc("881. Boats to Save People", "Medium", "Two Pointers"),
        lc("977. Squares of a Sorted Array", "Easy", "Two Pointers"),
        lc("283. Move Zeroes", "Easy", "Two Pointers"),
        lc("31. Next Permutation", "Medium", "Two Pointers"),
        lc("75. Sort Colors", "Medium", "Two Pointers"),
        lc("88. Merge Sorted Array", "Easy", "Two Pointers"),
        lc("252. Meeting Rooms", "Easy", "Intervals"),
        lc("253. Meeting Rooms II", "Medium", "Intervals"),
        lc("452. Minimum Number of Arrows to Burst Balloons", "Medium", "Intervals"),
        lc("763. Partition Labels", "Medium", "Intervals")
      ]
    },
    {
      title: "Stage 2C: Strings + Sliding Windows II",
      focus: "Work through parsing, compression, and less direct window constraints.",
      topic: "Strings / Sliding Window",
      problems: [
        lc("14. Longest Common Prefix", "Easy", "Strings"),
        lc("28. Find the Index of the First Occurrence in a String", "Easy", "Strings"),
        lc("443. String Compression", "Medium", "Strings"),
        lc("459. Repeated Substring Pattern", "Easy", "Strings"),
        lc("844. Backspace String Compare", "Easy", "Strings"),
        lc("1047. Remove All Adjacent Duplicates In String", "Easy", "Strings"),
        lc("165. Compare Version Numbers", "Medium", "Strings"),
        lc("6. Zigzag Conversion", "Medium", "Strings"),
        lc("8. String to Integer (atoi)", "Medium", "Strings"),
        lc("30. Substring with Concatenation of All Words", "Hard", "Sliding Window")
      ]
    },
    {
      title: "Stage 2D: Stack + Search II",
      focus: "Combine monotonic stacks, rotated arrays, and time-indexed search.",
      topic: "Stack / Binary Search",
      problems: [
        lc("33. Search in Rotated Sorted Array", "Medium", "Binary Search"),
        lc("81. Search in Rotated Sorted Array II", "Medium", "Binary Search"),
        lc("153. Find Minimum in Rotated Sorted Array", "Medium", "Binary Search"),
        lc("154. Find Minimum in Rotated Sorted Array II", "Hard", "Binary Search"),
        lc("981. Time Based Key-Value Store", "Medium", "Binary Search"),
        lc("735. Asteroid Collision", "Medium", "Stack"),
        lc("901. Online Stock Span", "Medium", "Stack"),
        lc("402. Remove K Digits", "Medium", "Stack"),
        lc("316. Remove Duplicate Letters", "Medium", "Stack"),
        lc("456. 132 Pattern", "Medium", "Stack")
      ]
    },
    {
      title: "Stage 2E: Linked Lists II",
      focus: "Strengthen pointer rewiring with sublist operations and sorted-list variants.",
      topic: "Linked List",
      problems: [
        lc("24. Swap Nodes in Pairs", "Medium", "Linked List"),
        lc("61. Rotate List", "Medium", "Linked List"),
        lc("82. Remove Duplicates from Sorted List II", "Medium", "Linked List"),
        lc("83. Remove Duplicates from Sorted List", "Easy", "Linked List"),
        lc("86. Partition List", "Medium", "Linked List"),
        lc("92. Reverse Linked List II", "Medium", "Linked List"),
        lc("160. Intersection of Two Linked Lists", "Easy", "Linked List"),
        lc("203. Remove Linked List Elements", "Easy", "Linked List"),
        lc("234. Palindrome Linked List", "Easy", "Linked List"),
        lc("328. Odd Even Linked List", "Medium", "Linked List")
      ]
    },
    {
      title: "Stage 2F: Trees II",
      focus: "Build and validate trees, then practice traversal contracts explicitly.",
      topic: "Trees",
      problems: [
        lc("98. Validate Binary Search Tree", "Medium", "Trees"),
        lc("230. Kth Smallest Element in a BST", "Medium", "Trees"),
        lc("105. Construct Binary Tree from Preorder and Inorder Traversal", "Medium", "Trees"),
        lc("106. Construct Binary Tree from Inorder and Postorder Traversal", "Medium", "Trees"),
        lc("114. Flatten Binary Tree to Linked List", "Medium", "Trees"),
        lc("144. Binary Tree Preorder Traversal", "Easy", "Trees"),
        lc("145. Binary Tree Postorder Traversal", "Easy", "Trees"),
        lc("94. Binary Tree Inorder Traversal", "Easy", "Trees"),
        lc("112. Path Sum", "Easy", "Trees"),
        lc("113. Path Sum II", "Medium", "Trees")
      ]
    },
    {
      title: "Stage 2G: Graphs II",
      focus: "Cover graph validity, border traversal, equation graphs, and bridge detection.",
      topic: "Graphs",
      problems: [
        lc("130. Surrounded Regions", "Medium", "Graphs"),
        lc("261. Graph Valid Tree", "Medium", "Graphs"),
        lc("323. Number of Connected Components in an Undirected Graph", "Medium", "Graphs"),
        lc("286. Walls and Gates", "Medium", "Graphs"),
        lc("399. Evaluate Division", "Medium", "Graphs"),
        lc("797. All Paths From Source to Target", "Medium", "Graphs"),
        lc("785. Is Graph Bipartite?", "Medium", "Graphs"),
        lc("990. Satisfiability of Equality Equations", "Medium", "Graphs"),
        lc("1192. Critical Connections in a Network", "Hard", "Graphs"),
        lc("269. Alien Dictionary", "Hard", "Graphs")
      ]
    },
    {
      title: "Stage 2H: Heap + Greedy II",
      focus: "Use priority queues and exchange arguments for scheduling and ordering.",
      topic: "Heap / Greedy",
      problems: [
        lc("692. Top K Frequent Words", "Medium", "Heap"),
        lc("1046. Last Stone Weight", "Easy", "Heap"),
        lc("355. Design Twitter", "Medium", "Heap"),
        lc("502. IPO", "Hard", "Heap"),
        lc("630. Course Schedule III", "Hard", "Greedy"),
        lc("767. Reorganize String", "Medium", "Greedy"),
        lc("134. Gas Station", "Medium", "Greedy"),
        lc("135. Candy", "Hard", "Greedy"),
        lc("406. Queue Reconstruction by Height", "Medium", "Greedy"),
        lc("45. Jump Game II", "Medium", "Greedy")
      ]
    },
    {
      title: "Stage 2I: Backtracking + DP II",
      focus: "Blend exhaustive search with memoization and recurrence design.",
      topic: "Backtracking / DP",
      problems: [
        lc("90. Subsets II", "Medium", "Backtracking"),
        lc("40. Combination Sum II", "Medium", "Backtracking"),
        lc("77. Combinations", "Medium", "Backtracking"),
        lc("131. Palindrome Partitioning", "Medium", "Backtracking"),
        lc("93. Restore IP Addresses", "Medium", "Backtracking"),
        lc("51. N-Queens", "Hard", "Backtracking"),
        lc("52. N-Queens II", "Hard", "Backtracking"),
        lc("698. Partition to K Equal Sum Subsets", "Medium", "Backtracking"),
        lc("784. Letter Case Permutation", "Medium", "Backtracking"),
        lc("47. Permutations II", "Medium", "Backtracking")
      ]
    },
    {
      title: "Stage 2J: Dynamic Programming II",
      focus: "Practice common one-dimensional and grid-style recurrence shapes.",
      topic: "Dynamic Programming",
      problems: [
        lc("53. Maximum Subarray", "Medium", "Dynamic Programming"),
        lc("55. Jump Game", "Medium", "Dynamic Programming"),
        lc("91. Decode Ways", "Medium", "Dynamic Programming"),
        lc("120. Triangle", "Medium", "Dynamic Programming"),
        lc("221. Maximal Square", "Medium", "Dynamic Programming"),
        lc("279. Perfect Squares", "Medium", "Dynamic Programming"),
        lc("377. Combination Sum IV", "Medium", "Dynamic Programming"),
        lc("494. Target Sum", "Medium", "Dynamic Programming"),
        lc("746. Min Cost Climbing Stairs", "Easy", "Dynamic Programming"),
        lc("518. Coin Change II", "Medium", "Dynamic Programming")
      ]
    }
  ];

  const stageThreeGroups = [
    {
      title: "Stage 3A: Arrays + Hashing III",
      focus: "Handle counting, ordering, and harder geometry-style array problems.",
      topic: "Arrays / Hashing",
      problems: [
        lc("315. Count of Smaller Numbers After Self", "Hard", "Arrays / Hashing"),
        lc("493. Reverse Pairs", "Hard", "Arrays / Hashing"),
        lc("327. Count of Range Sum", "Hard", "Arrays / Hashing"),
        lc("164. Maximum Gap", "Hard", "Arrays / Hashing"),
        lc("287. Find the Duplicate Number", "Medium", "Arrays / Hashing"),
        lc("442. Find All Duplicates in an Array", "Medium", "Arrays / Hashing"),
        lc("448. Find All Numbers Disappeared in an Array", "Easy", "Arrays / Hashing"),
        lc("974. Subarray Sums Divisible by K", "Medium", "Arrays / Hashing"),
        lc("525. Contiguous Array", "Medium", "Arrays / Hashing"),
        lc("149. Max Points on a Line", "Hard", "Arrays / Hashing")
      ]
    },
    {
      title: "Stage 3B: Two Pointers III",
      focus: "Practice higher-constraint pointer movement and sorted-subarray reasoning.",
      topic: "Two Pointers",
      problems: [
        lc("18. 4Sum", "Medium", "Two Pointers"),
        lc("16. 3Sum Closest", "Medium", "Two Pointers"),
        lc("259. 3Sum Smaller", "Medium", "Two Pointers"),
        lc("360. Sort Transformed Array", "Medium", "Two Pointers"),
        lc("658. Find K Closest Elements", "Medium", "Two Pointers"),
        lc("845. Longest Mountain in Array", "Medium", "Two Pointers"),
        lc("713. Subarray Product Less Than K", "Medium", "Two Pointers"),
        lc("923. 3Sum With Multiplicity", "Medium", "Two Pointers"),
        lc("1574. Shortest Subarray to be Removed to Make Array Sorted", "Medium", "Two Pointers"),
        lc("1004. Max Consecutive Ones III", "Medium", "Sliding Window")
      ]
    },
    {
      title: "Stage 3C: Advanced Strings",
      focus: "Work through edit-distance, matching, decomposition, and hard parsing.",
      topic: "Strings / DP",
      problems: [
        lc("10. Regular Expression Matching", "Hard", "Strings / DP"),
        lc("44. Wildcard Matching", "Hard", "Strings / DP"),
        lc("72. Edit Distance", "Hard", "Strings / DP"),
        lc("68. Text Justification", "Hard", "Strings"),
        lc("87. Scramble String", "Hard", "Strings / DP"),
        lc("97. Interleaving String", "Medium", "Strings / DP"),
        lc("115. Distinct Subsequences", "Hard", "Strings / DP"),
        lc("126. Word Ladder II", "Hard", "Strings / Graphs"),
        lc("214. Shortest Palindrome", "Hard", "Strings"),
        lc("726. Number of Atoms", "Hard", "Strings")
      ]
    },
    {
      title: "Stage 3D: Advanced Stack + Search",
      focus: "Solve calculator, rectangle, and kth-answer problems with exact invariants.",
      topic: "Stack / Binary Search",
      problems: [
        lc("224. Basic Calculator", "Hard", "Stack"),
        lc("227. Basic Calculator II", "Medium", "Stack"),
        lc("772. Basic Calculator III", "Hard", "Stack"),
        lc("85. Maximal Rectangle", "Hard", "Stack"),
        lc("410. Split Array Largest Sum", "Hard", "Binary Search"),
        lc("668. Kth Smallest Number in Multiplication Table", "Hard", "Binary Search"),
        lc("719. Find K-th Smallest Pair Distance", "Hard", "Binary Search"),
        lc("774. Minimize Max Distance to Gas Station", "Hard", "Binary Search"),
        lc("862. Shortest Subarray with Sum at Least K", "Hard", "Deque"),
        lc("907. Sum of Subarray Minimums", "Medium", "Stack")
      ]
    },
    {
      title: "Stage 3E: Design + Linked Structures",
      focus: "Practice data-structure APIs where state changes are the main difficulty.",
      topic: "Design / Linked Structures",
      problems: [
        lc("147. Insertion Sort List", "Medium", "Linked List"),
        lc("148. Sort List", "Medium", "Linked List"),
        lc("430. Flatten a Multilevel Doubly Linked List", "Medium", "Linked List"),
        lc("460. LFU Cache", "Hard", "Design"),
        lc("707. Design Linked List", "Medium", "Design"),
        lc("622. Design Circular Queue", "Medium", "Design"),
        lc("641. Design Circular Deque", "Medium", "Design"),
        lc("705. Design HashSet", "Easy", "Design"),
        lc("706. Design HashMap", "Easy", "Design"),
        lc("1206. Design Skiplist", "Hard", "Design")
      ]
    },
    {
      title: "Stage 3F: Trees III",
      focus: "Cover tree recovery, serialization, iterators, and construction variants.",
      topic: "Trees",
      problems: [
        lc("99. Recover Binary Search Tree", "Medium", "Trees"),
        lc("108. Convert Sorted Array to Binary Search Tree", "Easy", "Trees"),
        lc("109. Convert Sorted List to Binary Search Tree", "Medium", "Trees"),
        lc("116. Populating Next Right Pointers in Each Node", "Medium", "Trees"),
        lc("117. Populating Next Right Pointers in Each Node II", "Medium", "Trees"),
        lc("129. Sum Root to Leaf Numbers", "Medium", "Trees"),
        lc("173. Binary Search Tree Iterator", "Medium", "Trees"),
        lc("222. Count Complete Tree Nodes", "Medium", "Trees"),
        lc("297. Serialize and Deserialize Binary Tree", "Hard", "Trees"),
        lc("449. Serialize and Deserialize BST", "Medium", "Trees")
      ]
    },
    {
      title: "Stage 3G: Graphs III",
      focus: "Use graph modeling for routes, components, island variants, and all-state BFS.",
      topic: "Graphs",
      problems: [
        lc("310. Minimum Height Trees", "Medium", "Graphs"),
        lc("329. Longest Increasing Path in a Matrix", "Hard", "Graphs"),
        lc("444. Sequence Reconstruction", "Medium", "Graphs"),
        lc("547. Number of Provinces", "Medium", "Graphs"),
        lc("685. Redundant Connection II", "Hard", "Graphs"),
        lc("694. Number of Distinct Islands", "Medium", "Graphs"),
        lc("778. Swim in Rising Water", "Hard", "Graphs"),
        lc("815. Bus Routes", "Hard", "Graphs"),
        lc("847. Shortest Path Visiting All Nodes", "Hard", "Graphs"),
        lc("959. Regions Cut By Slashes", "Medium", "Graphs")
      ]
    },
    {
      title: "Stage 3H: Heap + Greedy III",
      focus: "Use heaps for medians, ranges, water trapping, and scheduling under constraints.",
      topic: "Heap / Greedy",
      problems: [
        lc("407. Trapping Rain Water II", "Hard", "Heap"),
        lc("480. Sliding Window Median", "Hard", "Heap"),
        lc("632. Smallest Range Covering Elements from K Lists", "Hard", "Heap"),
        lc("659. Split Array into Consecutive Subsequences", "Medium", "Greedy"),
        lc("871. Minimum Number of Refueling Stops", "Hard", "Heap"),
        lc("857. Minimum Cost to Hire K Workers", "Hard", "Heap"),
        lc("358. Rearrange String k Distance Apart", "Hard", "Heap"),
        lc("1054. Distant Barcodes", "Medium", "Greedy"),
        lc("1167. Minimum Cost to Connect Sticks", "Medium", "Heap"),
        lc("1642. Furthest Building You Can Reach", "Medium", "Heap")
      ]
    },
    {
      title: "Stage 3I: Backtracking III",
      focus: "Practice constraint-heavy DFS where pruning makes the solution viable.",
      topic: "Backtracking",
      problems: [
        lc("37. Sudoku Solver", "Hard", "Backtracking"),
        lc("140. Word Break II", "Hard", "Backtracking"),
        lc("282. Expression Add Operators", "Hard", "Backtracking"),
        lc("291. Word Pattern II", "Medium", "Backtracking"),
        lc("254. Factor Combinations", "Medium", "Backtracking"),
        lc("267. Palindrome Permutation II", "Medium", "Backtracking"),
        lc("301. Remove Invalid Parentheses", "Hard", "Backtracking"),
        lc("489. Robot Room Cleaner", "Hard", "Backtracking"),
        lc("679. 24 Game", "Hard", "Backtracking"),
        lc("996. Number of Squareful Arrays", "Hard", "Backtracking")
      ]
    },
    {
      title: "Stage 3J: Dynamic Programming III",
      focus: "Finish with hard DP and state-space problems that reward careful formulation.",
      topic: "Dynamic Programming",
      problems: [
        lc("32. Longest Valid Parentheses", "Hard", "Dynamic Programming"),
        lc("123. Best Time to Buy and Sell Stock III", "Hard", "Dynamic Programming"),
        lc("188. Best Time to Buy and Sell Stock IV", "Hard", "Dynamic Programming"),
        lc("312. Burst Balloons", "Hard", "Dynamic Programming"),
        lc("354. Russian Doll Envelopes", "Hard", "Dynamic Programming"),
        lc("368. Largest Divisible Subset", "Medium", "Dynamic Programming"),
        lc("403. Frog Jump", "Hard", "Dynamic Programming"),
        lc("446. Arithmetic Slices II - Subsequence", "Hard", "Dynamic Programming"),
        lc("472. Concatenated Words", "Hard", "Dynamic Programming"),
        lc("552. Student Attendance Record II", "Hard", "Dynamic Programming")
      ]
    }
  ];

  return {
    id: "leetcode-top-300",
    title: "LeetCode Top 300",
    date: "3 stages · 300 problems",
    summary: "Three 100-problem stages covering broad, high-frequency LeetCode categories without flattening everything into one list.",
    focus: ["300 problems", "3 stages", "High-frequency patterns", "Visual learning"],
    phases: [
      buildStagePhase(1, "Core 100", "Problems 1-100", stageOneGroups, "Foundation coverage across the core LeetCode patterns."),
      buildStagePhase(2, "Expansion 100", "Problems 101-200", stageTwoGroups, "Second-pass breadth with more variants, designs, and mixed constraints."),
      buildStagePhase(3, "Advanced 100", "Problems 201-300", stageThreeGroups, "Harder variants and advanced state-space problems after the core stages.")
    ]
  };
}

function buildStagePhase(stageNumber, title, date, groups, summary) {
  return {
    id: `stage-${stageNumber}`,
    title: `Stage ${stageNumber}: ${title}`,
    date,
    summary,
    focus: ["High frequency", "Broad coverage", "Pattern progression", "Execution attempts"],
    days: groups.map((group, groupIndex) => ({
      id: `stage-${stageNumber}-group-${groupIndex + 1}`,
      label: `S${stageNumber}.${groupIndex + 1}`,
      date: `Block ${groupIndex + 1}`,
      title: group.title.replace(/^Stage \d[A-J]:\s*/, ""),
      time: "2 focused sessions",
      focus: group.focus,
      tasks: group.problems
    }))
  };
}

const problemSetTemplates = [
  buildStageOneHundredTemplate()
];

function findTemplateProblemRecord(raw) {
  const lookup = problemId(raw);
  for (const template of problemSetTemplates) {
    for (const phase of template.phases || []) {
      for (const day of phase.days || []) {
        for (const task of day.tasks || []) {
          const record = makeProblemRecord(typeof task === "string" ? task : task.title, typeof task === "object" ? task : {});
          if (record.id === lookup || record.title === raw) return record;
        }
      }
    }
  }
  return null;
}

function makeId(prefix = "item") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function parseCompanies(value) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (!value) return [];
  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function makeProblemRecord(title, extra = {}) {
  const cleanTitle = String(title || "").trim();
  return {
    id: extra.id || problemId(cleanTitle),
    title: cleanTitle,
    url: extra.url || problemBriefs[cleanTitle]?.url || leetcodeUrl(cleanTitle),
    difficulty: extra.difficulty || "",
    topic: extra.topic || "",
    focus: extra.focus || "",
    frequency: extra.frequency ?? extra.frequencyScore ?? null,
    frequencyLabel: extra.frequencyLabel || (extra.frequency || extra.frequencyScore ? String(extra.frequency ?? extra.frequencyScore) : "Not sourced"),
    companies: parseCompanies(extra.companies),
    source: extra.source || "Curated seed list; measured frequency and company tags not attached."
  };
}

function collectPlanProblems(phases) {
  const problems = {};
  phases.forEach((phase) => {
    phase.days.forEach((day) => {
      day.tasks.forEach((task) => {
        const record = makeProblemRecord(typeof task === "string" ? task : task.title, typeof task === "object" ? task : {});
        problems[record.id] = { ...problems[record.id], ...record };
      });
    });
  });
  return problems;
}

function createPlanFromPhases(source, options = {}) {
  const phases = structuredClone(source.phases || (source.days ? [{ ...source, days: source.days }] : source));
  return {
    id: options.id || makeId("plan"),
    title: options.title || source.title || "Problem Set",
    date: options.date || source.date || "Custom set",
    summary: options.summary || source.summary || "A customizable LeetCode problem set.",
    focus: [...(source.focus || [])],
    builtIn: Boolean(options.builtIn),
    phases,
    problems: collectPlanProblems(phases)
  };
}

function createTemplatePlan(template) {
  return normalizePlan(createPlanFromPhases(template, {
    id: makeId(template.id),
    title: template.title,
    date: template.date,
    summary: template.summary
  }));
}

function initialState() {
  const stagedPlan = { ...createTemplatePlan(problemSetTemplates[0]), id: "leetcode-top-300-default", builtIn: true };
  return {
    schemaVersion: 2,
    activePlanId: stagedPlan.id,
    plans: [stagedPlan],
    activePhase: 0,
    activeDayByPhase: {},
    selectedProblem: "",
    selectedProblemId: "",
    timerSeconds: 45 * 60,
    progress: {},
    stepProgress: {},
    codeByProblem: {},
    attemptsByProblem: {},
    codeLanguage: "python",
    visualStep: 0,
    scratchpads: {},
    notes: ""
  };
}

let state = loadState();
let timerId = null;
let visualTimerId = null;

const $ = (selector) => document.querySelector(selector);

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) || "{}";
    const parsed = JSON.parse(saved);
    const base = initialState();
    if (!Object.keys(parsed).length) return base;
    if (parsed.codeLanguage !== "python") {
      parsed.codeByProblem = {};
      parsed.codeLanguage = "python";
    }
    if (Array.isArray(parsed.plans) && parsed.plans.length) {
      const stagePlan = { ...createTemplatePlan(problemSetTemplates[0]), id: "leetcode-top-300-default", builtIn: true };
      let plans = parsed.plans
        .map(normalizePlan)
        .filter((plan) => plan.title && plan.phases?.length);
      plans = plans.map((plan) => (plan.id === stagePlan.id ? stagePlan : plan));
      if (!plans.some((plan) => plan.id === stagePlan.id)) plans.unshift(stagePlan);
      const activePlanId = plans.some((plan) => plan.id === parsed.activePlanId) ? parsed.activePlanId : plans[0].id;
      const next = { ...base, ...parsed, schemaVersion: 2, plans, activePlanId };
      if (activePlanId !== parsed.activePlanId) {
        const first = getFirstPlanProblem(plans.find((plan) => plan.id === activePlanId));
        next.selectedProblem = first.title;
        next.selectedProblemId = first.id;
        next.activePhase = 0;
      }
      syncLoadedSelection(next);
      return next;
    }
    return base;
  } catch {
    return initialState();
  }
}

function getFirstPlanProblem(plan) {
  const firstTask = plan?.phases?.[0]?.days?.[0]?.tasks?.[0] || "";
  return plan?.problems?.[firstTask] || makeProblemRecord(firstTask);
}

function syncLoadedSelection(nextState) {
  const plan = nextState.plans.find((item) => item.id === nextState.activePlanId);
  if (!plan || !nextState.selectedProblemId) return;
  for (let phaseIndex = 0; phaseIndex < plan.phases.length; phaseIndex += 1) {
    const phase = plan.phases[phaseIndex];
    for (let dayIndex = 0; dayIndex < phase.days.length; dayIndex += 1) {
      const day = phase.days[dayIndex];
      const found = day.tasks.some((task) => {
        const record = plan.problems[task] || makeProblemRecord(task);
        return record.id === nextState.selectedProblemId;
      });
      if (!found) continue;
      nextState.activePhase = phaseIndex;
      nextState.activeDayByPhase[`${plan.id}:${phase.id}`] = dayIndex;
      return;
    }
  }
}

function saveState() {
  const persisted = { ...state };
  delete persisted.timerSeconds;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
}

function normalizePlan(plan) {
  const normalized = {
    id: plan.id || makeId("plan"),
    title: plan.title || "Problem Set",
    date: plan.date || "Custom set",
    summary: plan.summary || "A customizable LeetCode problem set.",
    focus: [...(plan.focus || [])],
    builtIn: Boolean(plan.builtIn),
    phases: structuredClone(plan.phases || []),
    problems: { ...(plan.problems || {}) }
  };
  normalized.phases.forEach((phase, phaseIndex) => {
    phase.id ||= `phase-${phaseIndex + 1}`;
    phase.title ||= normalized.title;
    phase.date ||= normalized.date;
    phase.summary ||= normalized.summary;
    phase.focus ||= [...normalized.focus];
    phase.days ||= [];
    phase.days.forEach((day, dayIndex) => {
      day.id ||= `day-${dayIndex + 1}`;
      day.label ||= `Day ${dayIndex + 1}`;
      day.date ||= day.label;
      day.title ||= "Practice";
      day.time ||= "Flexible";
      day.focus ||= "Practice deliberately and review missed cases.";
      day.tasks ||= [];
      day.tasks = day.tasks.map((task) => {
        const record = makeProblemRecord(typeof task === "string" ? task : task.title, typeof task === "object" ? task : {});
        normalized.problems[record.id] = { ...normalized.problems[record.id], ...record };
        return typeof task === "string" ? task : record.id;
      });
    });
  });
  if (!normalized.phases.length) {
    normalized.phases = [{
      id: "week",
      title: normalized.title,
      date: normalized.date,
      summary: normalized.summary,
      focus: normalized.focus,
      days: createBlankWeekDays()
    }];
  }
  return normalized;
}

function createBlankWeekDays() {
  return ["Mon", "Tue", "Wed", "Thu", "Fri"].map((label, index) => ({
    id: label.toLowerCase(),
    label,
    date: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][index],
    title: `${label} Practice`,
    time: "Flexible",
    focus: "Add problems for this day.",
    tasks: []
  }));
}

function createBlankPlan() {
  return normalizePlan({
    id: makeId("problem-set"),
    title: "New Problem Set",
    date: "Custom set",
    summary: "A customizable LeetCode problem set.",
    focus: [],
    phases: [{
      id: "week",
      title: "Custom Practice",
      date: "Custom set",
      summary: "A customizable LeetCode problem set.",
      focus: [],
      days: createBlankWeekDays()
    }],
    problems: {}
  });
}

function getActivePlan() {
  const plan = state.plans.find((item) => item.id === state.activePlanId) || state.plans[0];
  if (!plan) {
    const fallback = { ...createTemplatePlan(problemSetTemplates[0]), id: "leetcode-top-300-default", builtIn: true };
    state.plans = [fallback];
    state.activePlanId = fallback.id;
    return fallback;
  }
  return plan;
}

function allPhases() {
  return getActivePlan().phases;
}

function problemId(problem) {
  return String(problem || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getActivePhase() {
  const phases = allPhases();
  state.activePhase = Math.min(state.activePhase || 0, Math.max(phases.length - 1, 0));
  return phases[state.activePhase] || phases[0];
}

function getActiveDay() {
  const phase = getActivePhase();
  const index = state.activeDayByPhase[phaseKey(phase)] || 0;
  return phase.days[index] || phase.days[0];
}

function phaseKey(phase) {
  return `${getActivePlan().id}:${phase.id}`;
}

function getProblemRecord(problem) {
  const plan = getActivePlan();
  if (typeof problem === "object" && problem) return makeProblemRecord(problem.title, problem);
  const raw = String(problem || "");
  const saved = plan.problems[raw] || plan.problems[problemId(raw)];
  const canonical = findTemplateProblemRecord(raw) || (saved ? findTemplateProblemRecord(saved.id || saved.title) : null);
  if (saved && canonical) return makeProblemRecord(canonical.title, { ...saved, ...canonical, title: canonical.title });
  if (canonical) return canonical;
  return saved ? makeProblemRecord(saved.title || raw, saved) : makeProblemRecord(raw);
}

function getProblemTitle(problem) {
  return getProblemRecord(problem).title.replace(/^\d+\.\s*/, "");
}

function stripProblemNumber(title) {
  return String(title || "").replace(/^\d+\.\s*/, "");
}

function getProblemKey(problem) {
  return `${getActivePlan().id}:${getProblemRecord(problem).id}`;
}

function getProblemAttempts(problem) {
  return state.attemptsByProblem[getProblemKey(problem)] || [];
}

function findProblemLocation(problem) {
  const record = getProblemRecord(problem);
  const plan = getActivePlan();
  for (let phaseIndex = 0; phaseIndex < plan.phases.length; phaseIndex += 1) {
    const phase = plan.phases[phaseIndex];
    for (let dayIndex = 0; dayIndex < phase.days.length; dayIndex += 1) {
      const day = phase.days[dayIndex];
      if (day.tasks.some((task) => getProblemRecord(task).id === record.id)) {
        return { phase, phaseIndex, dayIndex };
      }
    }
  }
  return null;
}

function getProblems(phase) {
  return phase.days.flatMap((day) => day.tasks.map((task) => {
    const record = getProblemRecord(task);
    return { ...day, problem: record.title, problemId: record.id, problemRecord: record };
  }));
}

function getActiveBlockProblems() {
  const day = getActiveDay();
  return day.tasks.map((task) => {
    const record = getProblemRecord(task);
    return { ...day, problem: record.title, problemId: record.id, problemRecord: record };
  });
}

function isProblemDone(problem) {
  return Boolean(state.progress[getProblemKey(problem)]);
}

function setSelectedProblem(problem) {
  const record = getProblemRecord(problem);
  const location = findProblemLocation(record.title);
  state.selectedProblem = record.title;
  state.selectedProblemId = record.id;
  if (location) {
    state.activePhase = location.phaseIndex;
    state.activeDayByPhase[phaseKey(location.phase)] = location.dayIndex;
  }
  state.visualStep = 0;
  stopVisualPlayback();
  saveState();
  renderProblemList();
  renderCodingPanel();
  renderVisualModel();
  renderCodeEditor();
}

function inferVisualKey(problem) {
  const record = getProblemRecord(problem);
  const normalized = stripProblemNumber(record.title);
  const titleText = normalized.toLowerCase();
  const text = `${titleText} ${record.topic || ""} ${record.focus || ""}`.toLowerCase();
  if (problemVisualConfigs[record.title]) return problemVisualConfigs[record.title].key;
  if (problemVisualConfigs[normalized]) return problemVisualConfigs[normalized].key;
  if (problemVisualMap[record.title]) return problemVisualMap[record.title];
  if (problemVisualMap[normalized]) return problemVisualMap[normalized];
  if (titleText.includes("matrix") || titleText.includes("rotate image") || titleText.includes("spiral") || titleText.includes("island") || titleText.includes("grid") || titleText.includes("flood")) return "bfsGrid";
  if (titleText.includes("binary search") || titleText.includes("koko") || titleText.includes("position") || titleText.includes("search in rotated")) return "binarySearch";
  if (titleText.includes("substring") || titleText.includes("window") || titleText.includes("replacement") || titleText.includes("palindrome") || titleText.includes("container")) return "slidingWindow";
  if (titleText.includes("k closest") || titleText.includes("kth") || titleText.includes("heap") || titleText.includes("priority") || titleText.includes("median from data stream")) return "heap";
  if (titleText.includes("course") || titleText.includes("schedule") || titleText.includes("topological") || titleText.includes("alien dictionary")) return "topo";
  if (titleText.includes("network") || titleText.includes("flight") || titleText.includes("dijkstra") || titleText.includes("weighted") || titleText.includes("path with minimum effort")) return "dijkstra";
  if (titleText.includes("tree") || titleText.includes("view") || titleText.includes("trie")) return "treeBfs";
  if (titleText.includes("account") || titleText.includes("province") || titleText.includes("union") || titleText.includes("component") || titleText.includes("equation") || titleText.includes("satisfiability")) return "unionFind";
  if (titleText.includes("model") || titleText.includes("retrieval") || titleText.includes("ranking") || titleText.includes("classifier") || titleText.includes("embedding")) return "mlSystem";
  if (titleText.includes("two sum") || titleText.includes("anagram") || titleText.includes("duplicate") || titleText.includes("top k frequent") || titleText.includes("consecutive") || titleText.includes("subarray sum") || titleText.includes("product of array") || titleText.includes("sudoku") || titleText.includes("majority") || titleText.includes("missing positive")) return "hashMap";
  if (text.includes("graph")) return "bfsGrid";
  if (text.includes("dynamic programming") || text.includes("dp")) return "slidingWindow";
  if (text.includes("backtracking")) return "treeBfs";
  if (text.includes("prefix") || text.includes("hash") || text.includes("map") || text.includes("set") || text.includes("arrays")) return "hashMap";
  if (text.includes("two pointers") || text.includes("sliding")) return "slidingWindow";
  if (text.includes("heap") || text.includes("greedy")) return "heap";
  return "bfsGrid";
}

function getProblemVisual(problem) {
  const record = getProblemRecord(problem);
  const config = problemVisualConfigs[record.title] || problemVisualConfigs[stripProblemNumber(record.title)];
  if (config) {
    const base = visualModels[config.key] || visualModels.hashMap;
    return { ...base, ...config };
  }

  const key = inferVisualKey(record);
  const base = visualModels[key] || visualModels.bfsGrid;
  const title = stripProblemNumber(record.title);
  const topic = record.topic || base.pattern;
  return {
    ...base,
    key,
    title: `${title} Visual Model`,
    summary: record.focus || `Use the ${base.pattern} model for this ${topic} problem.`,
    steps: [
      `Map the prompt to ${base.pattern}.`,
      record.focus || base.steps[0],
      "Trace the sample input through the state changes before coding."
    ],
    frames: animationCopy[key].map(([frameTitle, note], index) => [
      frameTitle,
      `${title}: ${note}`,
      [title, topic, base.pattern].filter(Boolean),
      [`step ${index + 1}`, record.difficulty || "practice", record.focus || base.summary]
    ])
  };
}

function renderVisualModel() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const visual = getProblemVisual(selected);
  const frames = getVisualFrames(visual);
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
  const frames = getVisualFrames(getProblemVisual(selected));
  state.visualStep = (state.visualStep + delta + frames.length) % frames.length;
  saveState();
  renderVisualModel();
}

function stopVisualPlayback() {
  window.clearInterval(visualTimerId);
  visualTimerId = null;
}

function getHarness(problem) {
  const record = getProblemRecord(problem);
  return problemHarnesses[record.title] || problemHarnesses[stripProblemNumber(record.title)] || null;
}

function getEditorCode(problem) {
  const record = getProblemRecord(problem);
  const key = getProblemKey(record);
  const harness = getHarness(record.title);
  if (state.codeByProblem[key]) return state.codeByProblem[key];
  if (harness) return harness.stub;
  const name = record.title.replace(/^\d+\.\s*/, "");
  return `class Solution:\n    def solve(self, *args):\n        \"\"\"${name}\n        Add your own test cases once this problem has a built-in harness.\n        \"\"\"\n        pass\n`;
}

function updateEditorGutter() {
  const lines = $("#codeEditor").value.split("\n").length;
  $("#editorGutter").textContent = Array.from({ length: lines }, (_, index) => index + 1).join("\n");
}

function renderCodeEditor() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const record = getProblemRecord(selected);
  $("#codeEditor").value = getEditorCode(record.title);
  updateEditorGutter();
  const harness = getHarness(record.title);
  if (harness?.className) {
    $("#testOutput").textContent = `${harness.tests.length} operation test ready. Implement class ${harness.className} and press Run tests.`;
  } else {
    $("#testOutput").textContent = harness
      ? `${harness.tests.length} sample tests ready. Implement Solution.${harness.fn}(...) and press Run tests.`
      : "No built-in test harness for this item yet. You can still write notes or code here.";
  }
  renderCodexPrompt();
  renderSolutionGuide();
}

function solutionStepsFor(record) {
  const visual = getProblemVisual(record.title);
  const brief = problemBriefs[record.title] || problemBriefs[getProblemTitle(record.title)];
  if (brief) {
    return [
      "Restate the input, output, and constraints before coding.",
      ...brief.hints,
      "Run the provided examples, then test one boundary case and one failure case."
    ];
  }
  return [
    `Classify the problem as ${visual.pattern} unless the prompt suggests a stronger pattern.`,
    ...visual.steps,
    "Write the simplest correct version first, then state time and space complexity."
  ];
}

function renderSolutionGuide() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const record = getProblemRecord(selected);
  const visual = getProblemVisual(record.title);
  const attempts = getProblemAttempts(record.title);
  const guide = $("#solutionGuide");
  const history = $("#attemptHistory");
  if (!guide || !history) return;

  guide.innerHTML = `
    <h4>Solution Guide</h4>
    <p><strong>${escapeHtml(visual.pattern)}</strong> · ${escapeHtml(record.topic || "General practice")}${record.difficulty ? ` · ${escapeHtml(record.difficulty)}` : ""}</p>
    <p>${escapeHtml(record.focus || visual.summary)}</p>
    <p>${problemSignalLabels(record).map(escapeHtml).join(" · ")}</p>
    <ol>${solutionStepsFor(record).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
    ${record.url ? `<a class="text-link" href="${escapeHtml(record.url)}" target="_blank" rel="noreferrer">Open source problem</a>` : ""}
  `;

  history.innerHTML = `
    <h4>Attempts</h4>
    ${attempts.length ? attempts.slice(0, 5).map((attempt) => `
      <div class="attempt-row">
        <strong>${attempt.passed}/${attempt.total} passed</strong>
        <span>${escapeHtml(new Date(attempt.at).toLocaleString())}</span>
        <code>${escapeHtml(attempt.summary)}</code>
      </div>
    `).join("") : "<p>No runs saved yet.</p>"}
  `;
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
  const record = getProblemRecord(selected);
  const harness = getHarness(record.title);
  const output = $("#testOutput");
  if (!harness) {
    output.textContent = "This problem does not have a built-in Python runner yet. Add one in app.js or use the editor as a scratchpad.";
    output.className = "test-output warn";
    return;
  }

  const code = $("#codeEditor").value;
  const key = getProblemKey(record.title);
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
        className: harness.className,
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
    saveAttempt(record.title, code, 0, harness.tests.length, payload.error);
    renderCodexPrompt();
    renderSolutionGuide();
    return;
  }

  const results = payload.results || [];

  const passed = results.filter((result) => result.pass).length;
  saveAttempt(
    record.title,
    code,
    passed,
    results.length,
    results.map((result) => `${result.pass ? "PASS" : "FAIL"} ${result.index}`).join(", ")
  );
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
  renderSolutionGuide();
}

function saveAttempt(problem, code, passed, total, summary) {
  const key = getProblemKey(problem);
  const attempts = state.attemptsByProblem[key] || [];
  state.attemptsByProblem[key] = [{
    at: new Date().toISOString(),
    passed,
    total,
    summary,
    code
  }, ...attempts].slice(0, 20);
  saveState();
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
  const record = getProblemRecord(selected);
  const visual = getProblemVisual(record.title);
  const question = $("#codexQuestion")?.value.trim() || "Help me debug or improve this solution.";
  const code = $("#codeEditor")?.value || getEditorCode(record.title);
  const testOutput = $("#testOutput")?.innerText || "";
  return [
    `Problem: ${record.title}`,
    record.url ? `URL: ${record.url}` : "",
    record.difficulty ? `Difficulty: ${record.difficulty}` : "",
    record.topic ? `Topic: ${record.topic}` : "",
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
  ].filter((line, index, lines) => line || lines[index - 1] !== "").join("\n");
}

function renderCodexPrompt() {
  const preview = $("#codexPromptPreview");
  if (!preview) return;
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const record = getProblemRecord(selected);
  const visual = getProblemVisual(record.title);
  preview.textContent = `Ready to ask about ${record.title}. Context will include ${visual.pattern}, your code, and latest test output.`;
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

function selectPlan(planId) {
  const plan = state.plans.find((item) => item.id === planId);
  if (!plan) return;
  state.activePlanId = plan.id;
  state.activePhase = 0;
  state.selectedProblem = "";
  state.selectedProblemId = "";
  stopVisualPlayback();
  const firstTask = plan.phases[0]?.days[0]?.tasks[0];
  if (firstTask) {
    const record = plan.problems[firstTask] || makeProblemRecord(firstTask);
    state.selectedProblem = record.title;
    state.selectedProblemId = record.id;
  }
  saveState();
  render();
}

function renderPlanControls() {
  const planSelect = $("#planSelect");
  const templateSelect = $("#templateSelect");
  planSelect.innerHTML = "";
  state.plans.forEach((plan) => {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = plan.title;
    option.selected = plan.id === getActivePlan().id;
    planSelect.appendChild(option);
  });

  templateSelect.innerHTML = "";
  problemSetTemplates.forEach((template) => {
    const option = document.createElement("option");
    option.value = template.id;
    option.textContent = template.title;
    templateSelect.appendChild(option);
  });

  $("#deletePlan").disabled = Boolean(getActivePlan().builtIn);
}

function createPlanFromSelectedTemplate() {
  const template = problemSetTemplates.find((item) => item.id === $("#templateSelect").value) || problemSetTemplates[0];
  const plan = createTemplatePlan(template);
  state.plans.push(plan);
  selectPlan(plan.id);
}

function createNewBlankPlan() {
  const plan = createBlankPlan();
  const title = window.prompt("Name this problem set:", plan.title);
  if (title === null) return;
  plan.title = title.trim() || plan.title;
  plan.phases[0].title = plan.title;
  state.plans.push(plan);
  selectPlan(plan.id);
}

function renameActivePlan() {
  const plan = getActivePlan();
  const title = window.prompt("Rename this plan:", plan.title);
  if (title === null) return;
  const next = title.trim();
  if (!next) return;
  plan.title = next;
  if (plan.phases.length === 1) plan.phases[0].title = next;
  saveState();
  render();
}

function deleteActivePlan() {
  const plan = getActivePlan();
  if (plan.builtIn || state.plans.length <= 1) return;
  if (!window.confirm(`Delete "${plan.title}"? Progress for this plan will be removed.`)) return;
  state.plans = state.plans.filter((item) => item.id !== plan.id);
  Object.keys(state.progress).forEach((key) => {
    if (key.startsWith(`${plan.id}:`)) delete state.progress[key];
  });
  state.activePlanId = state.plans[0].id;
  state.activePhase = 0;
  state.selectedProblem = "";
  state.selectedProblemId = "";
  saveState();
  render();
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
  const key = phaseKey(phase);
  const tabs = $("#dayTabs");
  tabs.innerHTML = "";
  phase.days.forEach((day, index) => {
    const done = day.tasks.filter((task) => isProblemDone(getProblemRecord(task).title)).length;
    const total = day.tasks.length;
    const button = document.createElement("button");
    button.className = `day-button${index === (state.activeDayByPhase[key] || 0) ? " active" : ""}`;
    button.innerHTML = `
      <span>${escapeHtml(day.label)}<small>${escapeHtml(day.title)}</small></span>
      <strong>${done}/${total}</strong>
    `;
    button.setAttribute("role", "tab");
    button.addEventListener("click", () => {
      state.activeDayByPhase[key] = index;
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
    const record = getProblemRecord(task);
    const item = document.createElement("li");
    item.className = `check-row${isProblemDone(record.title) ? " done" : ""}${state.selectedProblemId === record.id ? " selected" : ""}`;
    item.innerHTML = `<input type="checkbox" ${isProblemDone(record.title) ? "checked" : ""} aria-label="${record.title}"><button type="button">${record.title}</button>`;
    item.querySelector("input").addEventListener("change", (event) => {
      state.progress[getProblemKey(record.title)] = event.target.checked;
      saveState();
      render();
    });
    item.querySelector("button").addEventListener("click", () => setSelectedProblem(record.title));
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
  getActiveBlockProblems().forEach((item) => {
    const record = getProblemRecord(item.problem);
    const metadata = [
      `<span class="difficulty-pill ${escapeHtml((record.difficulty || "").toLowerCase())}">${escapeHtml(record.difficulty || "Any")}</span>`,
      `<span>${escapeHtml(record.topic || item.title)}</span>`
    ];
    if (record.frequency !== null && record.frequency !== undefined) {
      metadata.push(`<span>Freq ${escapeHtml(record.frequencyLabel || record.frequency)}</span>`);
    }
    if (record.companies.length) {
      metadata.push(`<span>${escapeHtml(record.companies.slice(0, 3).join(", "))}</span>`);
    }
    const row = document.createElement("div");
    row.className = `problem-row${state.selectedProblemId === record.id ? " selected" : ""}`;
    row.innerHTML = `
      <input type="checkbox" ${isProblemDone(record.title) ? "checked" : ""} aria-label="${escapeHtml(record.title)}">
      <button type="button" class="problem-main">
        <strong>${escapeHtml(record.title)}</strong>
        <span class="problem-meta">${metadata.join("")}</span>
      </button>
      <button type="button" class="text-button">Practice</button>
    `;
    row.querySelector("input").addEventListener("change", (event) => {
      state.progress[getProblemKey(record.title)] = event.target.checked;
      saveState();
      render();
    });
    row.querySelector(".problem-main").addEventListener("click", () => setSelectedProblem(record.title));
    row.querySelector(".text-button").addEventListener("click", () => setSelectedProblem(record.title));
    list.appendChild(row);
  });
}

function renderCodingPanel() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  if (selected && !state.selectedProblem) setSelectedProblem(selected);
  const record = getProblemRecord(selected);
  const selectedId = getProblemKey(record.title);
  $("#selectedProblemLabel").textContent = record.title || "No problem selected";
  renderProblemBrief();
  renderVisualModel();
  renderSolutionGuide();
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

function problemSignalLabels(record) {
  const labels = [];
  if (record.frequency !== null && record.frequency !== undefined) {
    labels.push(`Frequency ${record.frequencyLabel || record.frequency}`);
  }
  if (record.companies.length) {
    labels.push(`Companies: ${record.companies.slice(0, 5).join(", ")}${record.companies.length > 5 ? ` +${record.companies.length - 5}` : ""}`);
  }
  if (labels.length && record.source) labels.push(`Source: ${record.source}`);
  return labels;
}

function renderProblemSignals(record) {
  const signals = $("#problemSignals");
  if (!signals) return;
  signals.innerHTML = "";
  problemSignalLabels(record).forEach((label) => {
    const pill = document.createElement("span");
    pill.className = "signal-pill";
    pill.textContent = label;
    signals.appendChild(pill);
  });
}

function renderProblemBrief() {
  const selected = state.selectedProblem || getActiveDay().tasks[0] || "";
  const record = getProblemRecord(selected);
  const harness = getHarness(record.title);
  const visual = getProblemVisual(record.title);
  const brief = problemBriefs[record.title] || problemBriefs[getProblemTitle(record.title)] || {
    url: record.url || "#",
    goal: [record.difficulty, record.topic, record.focus || "Generic LeetCode practice item."]
      .filter(Boolean)
      .join(" · "),
    input: "Use the LeetCode prompt for exact input constraints.",
    output: "Return the value requested by the problem statement.",
    edges: ["Clarify empty input and boundary sizes.", "Test one minimal case.", "Test one case that breaks the obvious brute force."],
    hints: [record.focus || "Identify the pattern before coding.", `Likely pattern: ${visual.pattern}.`]
  };
  $("#problemGoal").textContent = brief.goal;
  $("#problemInput").textContent = brief.input;
  $("#problemOutput").textContent = brief.output;
  const link = $("#leetcodeLink");
  link.href = brief.url;
  link.hidden = brief.url === "#";
  renderProblemSignals(record);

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
  const candidates = allPhases()
    .flatMap((phase) => getProblems(phase))
    .filter((item) => !isProblemDone(item.problem))
    .sort((a, b) => {
      const rank = { Hard: 0, Medium: 1, Easy: 2 };
      return (rank[a.problemRecord.difficulty] ?? 3) - (rank[b.problemRecord.difficulty] ?? 3);
    })
    .slice(0, 8);
  candidates.forEach((candidate) => {
    const record = candidate.problemRecord;
    const location = findProblemLocation(record.title);
    const meta = [
      location?.phase?.title?.replace(/^Stage\s*/, "S") || "Stage",
      candidate.title,
      record.difficulty,
    ].filter(Boolean).join(" · ");
    const row = document.createElement("li");
    row.innerHTML = `
      <button type="button">
        <strong>${escapeHtml(candidate.problem)}</strong>
        <small>${escapeHtml(meta)}</small>
      </button>
    `;
    row.querySelector("button").addEventListener("click", () => setSelectedProblem(candidate.problem));
    list.appendChild(row);
  });
  $("#priorityCount").textContent = `${candidates.length} next`;
}

function getPhaseScore(phase) {
  const problems = getProblems(phase);
  const done = problems.filter((item) => isProblemDone(item.problem)).length;
  return { done, total: problems.length, percent: problems.length ? Math.round((done / problems.length) * 100) : 0 };
}

function getOverallScore() {
  const problems = allPhases().flatMap((phase) => getProblems(phase));
  const unique = [...new Map(problems.map((item) => [item.problemId, item])).values()];
  const done = unique.filter((item) => isProblemDone(item.problem)).length;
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
  const blockProblems = getActiveBlockProblems();
  const problems = blockProblems.filter((item) => !isProblemDone(item.problem));
  const pool = problems.length ? problems : blockProblems;
  const selected = pool[Math.floor(Math.random() * pool.length)];
  if (selected) setSelectedProblem(selected.problem);
}

function renderPhaseOptions() {
  const select = $("#phaseInput");
  select.innerHTML = "";
  allPhases().forEach((phase, index) => {
    const option = document.createElement("option");
    option.value = phase.id;
    option.textContent = `${phase.date} - ${phase.title}`;
    option.selected = index === state.activePhase;
    select.appendChild(option);
  });
  renderDayOptions();
}

function renderDayOptions() {
  const phaseId = $("#phaseInput").value || getActivePhase().id;
  const phase = allPhases().find((item) => item.id === phaseId) || getActivePhase();
  const activeDay = getActiveDay();
  const select = $("#dayInput");
  select.innerHTML = "";
  phase.days.forEach((day) => {
    const option = document.createElement("option");
    option.value = day.id;
    option.textContent = `${day.label} - ${day.title}`;
    option.selected = day.id === activeDay?.id;
    select.appendChild(option);
  });
}

function bindEvents() {
  $("#planSelect").addEventListener("change", (event) => selectPlan(event.target.value));
  $("#newBlankPlan").addEventListener("click", createNewBlankPlan);
  $("#createFromTemplate").addEventListener("click", createPlanFromSelectedTemplate);
  $("#renamePlan").addEventListener("click", renameActivePlan);
  $("#deletePlan").addEventListener("click", deleteActivePlan);
  $("#phaseInput").addEventListener("change", renderDayOptions);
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
    const plan = getActivePlan();
    const phase = plan.phases.find((item) => item.id === String(form.get("phase"))) || getActivePhase();
    const day = phase.days.find((item) => item.id === String(form.get("day"))) || getActiveDay();
    const record = makeProblemRecord(String(form.get("problem")).trim(), {
      topic: String(form.get("topic")).trim(),
      url: String(form.get("url")).trim(),
      difficulty: String(form.get("difficulty")).trim(),
      focus: String(form.get("focus")).trim()
    });
    if (!record.topic || !record.title) return;
    plan.problems[record.id] = record;
    if (!day.tasks.includes(record.id) && !day.tasks.includes(record.title)) day.tasks.push(record.id);
    if (record.topic && !phase.focus.includes(record.topic)) phase.focus.push(record.topic);
    if (record.topic && !plan.focus.includes(record.topic)) plan.focus.push(record.topic);
    setSelectedProblem(record.title);
    event.currentTarget.reset();
    $("#addPanel").hidden = true;
    saveState();
    render();
  });
  $("#scratchpad").addEventListener("input", (event) => {
    const key = state.selectedProblem ? getProblemKey(state.selectedProblem) : "";
    if (!key) return;
    state.scratchpads[key] = event.target.value;
    saveState();
  });
  $("#codeEditor").addEventListener("input", (event) => {
    const key = state.selectedProblem ? getProblemKey(state.selectedProblem) : "";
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
    const key = getProblemKey(selected);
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
    state = initialState();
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
      window.prompt("Copy your solver data:", payload);
    }
  });
}

function render() {
  renderPlanControls();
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
