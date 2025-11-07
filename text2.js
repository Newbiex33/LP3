// Daa

// The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding numbers.
// F(n)=F(n−1)+F(n−2)
// F(0)=0,F(1)=1

// An iterative method uses loops (like for or while) to repeat a process step by step without using recursion or function calls to itself.

// A recursive method is one where a function calls itself to solve smaller versions of the same problem.

// tc
// Method	Formula / Growth	Explanation
// Iterative	O(n)	Loop runs n times; each iteration takes constant time.
// Recursive	O(2ⁿ) (Exponential)	Each call spawns 2 more calls, leading to repeated computations.

// sc
// Method	Formula	Explanation
// Iterative	O(1)	Only a few variables (first, second, next).
// Recursive	O(n)	Because each recursive call adds a new function frame to the stack.

// The Fibonacci sequence is a series of numbers where each term is the sum of the previous two terms.
// The iterative method uses a loop to calculate Fibonacci numbers sequentially, while the recursive method calls itself repeatedly to compute the same values.
// The iterative approach has time complexity O(n) and space complexity O(1), whereas the recursive approach has time complexity O(2ⁿ) and space complexity O(n) due to function call overhead.

//-------------------------------------------------------------------------

// The Knapsack Problem is a classic optimization problem in computer science.
// You are given:
// A set of items, each with:
// a value (profit)
// and a weight
// A bag (knapsack) that can carry a maximum weight W.
// Goal:
// Choose items to put in the knapsack such that the total value is maximized without exceeding the weight capacity.

// In the 0/1 Knapsack problem, you can either:
// Take an item completely (1)
// Or leave it completely (0)
// You cannot take a fraction of an item.

// In the Fractional Knapsack, you can take fractions of items.
// So you can take half of one item or one-third of another if needed.

// The Greedy Strategy (also called the Greedy Method or Greedy Technique) is an algorithmic approach where a problem is solved step by step,
// making the locally optimal choice at each step,
// with the hope that these local choices will lead to the globally optimal solution.
// A greedy algorithm always picks the best option available at the moment without reconsidering its decision later.
// Algorithm (Greedy)

// Compute value/weight ratio for all items.
// Sort items by descending ratio.
// Pick items while there is capacity left.
// If item fits → take all.
// Else → take fractional part.
// Time Complexity: O(n log n) (because of sorting)
// Space Complexity: O(1)

// The Knapsack problem is about selecting items to maximize total value under a weight constraint.
// In the 0/1 Knapsack, you must take items fully or not at all, so dynamic programming is used.
// In the Fractional Knapsack, fractions of items are allowed, so the greedy method is optimal.
// Fractional Knapsack is faster (O(n log n)), while 0/1 Knapsack is slower (O(n × W)) but handles discrete choices.

//-------------------------------------------------------------------------

// Huffman Encoding is a lossless data compression algorithm.
// It assigns shorter binary codes to more frequent characters and longer codes to less frequent ones, so that the total number of bits needed to represent data is minimized.

// Goal:
// Minimize the average code length used to represent a set of characters based on their frequency.

// It repeatedly combines the two smallest frequency nodes to build the Huffman Tree — always making the best local choice at each step (greedy).
// This results in the optimal prefix code (shortest possible average length).

// Step 1: Build frequency table

// Count the frequency of each character.

// Step 2: Build a min-heap (priority queue)

// Each node represents a character and its frequency.
// Heap is ordered by frequency (smallest frequency = highest priority).

// Step 3: Construct Huffman Tree

// Repeat until one node (root) remains:
// Remove two smallest-frequency nodes.
// Create a new internal node with frequency = sum of both.
// Assign the two nodes as left and right children.
// Add the new node back to the priority queue.

// Step 4: Generate codes
// Traverse the tree:
// Go left → append ‘0’
// Go right → append ‘1’
// The code generated at each leaf node is that character’s Huffman Code.

// Step	Operation	Complexity
// Build priority queue	O(n log n)	
// Extract & insert nodes	O(n log n)	
// Generate codes (tree traversal)	O(n)	
// Total Time Complexity	O(n log n)	
// Space Complexity	O(n)

// Huffman Encoding is a Greedy Algorithm used for data compression.
// It builds a binary tree where low-frequency characters have longer codes and high-frequency characters have shorter codes.

// Steps:

// Create a priority queue with character frequencies.
// Repeatedly combine two smallest nodes.
// Assign 0 and 1 to left and right edges respectively.
// Traverse the tree to generate codes.
// Greedy choice: Always combine the two least frequent nodes first.

// Complexity: O(n log n)


//-------------------------------------------------------------------------

// The N-Queens Problem is a classic backtracking problem in computer science and artificial intelligence.

// Definition:

// You have an N x N chessboard.
// You must place N queens on the board such that no two queens attack each other.

// Backtracking is an algorithmic technique used to solve problems recursively by building a solution step by step, and removing (backtracking) those steps that fail to satisfy the conditions.

// algo -
// Place a queen in a row.
// Try every column in that row.
// If placing the queen leads to a valid position (no conflict):
// Move to the next row (recursively).
// If it leads to conflict:
// Backtrack (remove the queen and try another column).
// Repeat until all queens are placed or no solution exists.

// tc - O(N!)
// Explanation:
// Row 1 → N choices
// Row 2 → N - 1 choices (since 1 column blocked)

// sc- O(N2)
// Chessboard:
// N x N matrix → O(N²)

// Recursion stack:
// Depth = N (one recursive call per row) → O(N)

// The N-Queens Problem is to place N queens on an N×N chessboard so that no two queens attack each other.
// It is solved using the Backtracking technique, where queens are placed one by one in each row, checking for safety before placing.
// If a placement leads to a dead-end, the algorithm backtracks and tries another column.
// The time complexity is O(N!) because every configuration may need to be explored, and the space complexity is O(N²) due to the board representation.
// Backtracking helps efficiently prune invalid states and find valid solutions.

//-------------------------------------------------------------------------

// Quick Sort is a divide-and-conquer sorting algorithm.

// It works by:
// Selecting a pivot element from the array.

// Partitioning the array — placing smaller elements to the left of the pivot and larger elements to the right.
// Recursively repeating the process for the left and right subarrays.

// Key Idea

// Divide → partition the array around a pivot.
// Conquer → recursively sort the partitions.
// Combine → nothing to combine (in-place sorting).

// 2. Deterministic vs Randomized Quick Sort
// Variant	Pivot Selection	Example
// Deterministic QuickSort	Always picks a fixed pivot, usually the last element	pivot = arr[high]
// Randomized QuickSort	Picks a random pivot from the subarray	pivot = arr[randomIndex]
// Why Randomized?

// In the deterministic version, if the array is already sorted or nearly sorted, the pivot choice (always last element) causes unbalanced partitions, leading to worst-case O(n²) time.
// The randomized version avoids this by selecting a pivot randomly, ensuring balanced partitions on average → O(n log n) expected time.

// 6. Time Complexity Analysis
// Case	Deterministic	Randomized
// Best Case	O(n log n)	O(n log n)
// Average Case	O(n log n)	O(n log n)
// Worst Case	O(n²) (when array already sorted)	O(n log n) expected
// Space Complexity - O(log n)

// QuickSort is a divide-and-conquer sorting algorithm that selects a pivot element, partitions the array around it, and recursively sorts the subarrays.

// In Deterministic QuickSort, a fixed pivot (e.g., last element) is chosen, which can lead to O(n²) time for sorted data.
// In Randomized QuickSort, the pivot is chosen randomly, minimizing the chance of worst-case splits and ensuring expected O(n log n) time.

// Time Complexity:
// Best / Average: O(n log n)
// Worst: O(n²)
// Space Complexity: O(log n) (for recursion stack).

// Randomized QuickSort is preferred in practice because it avoids worst-case performance on specific input patterns.