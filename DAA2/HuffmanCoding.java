import java.util.PriorityQueue;
import java.util.Comparator;

// Node class for Huffman Tree
class Node {
    char ch;
    int freq;
    Node left, right;

    Node(char ch, int freq) {
        this.ch = ch;
        this.freq = freq;
        this.left = null;
        this.right = null;
    }
}

// Comparator for PriorityQueue // arrage smallest frequercy first
class NodeComparator implements Comparator<Node> {
    public int compare(Node a, Node b) {
        return a.freq - b.freq;
    }
}

// This defines how to compare nodes — smaller frequency = higher priority.
// This is a recursive tree traversal.
// Base case: If a node is a leaf (no children), print its character and its binary code.
// Recursive step:
// Going left adds "0" to the code.
// Going right adds "1".

 public class HuffmanCoding {

    // Generate Huffman Codes
    public static void generateCodes(Node root, String code, StringBuilder result) {
        if (root == null) return;

        // Leaf node
        if (root.left == null && root.right == null) {
            result.append(root.ch).append(":").append(code).append("\n");
            return;
        }

        generateCodes(root.left, code + "0", result);
        generateCodes(root.right, code + "1", result);
    }

    // Build Huffman Tree and encode
    public static void huffmanEncode(char[] chars, int[] freqs) {
        PriorityQueue<Node> pq = new PriorityQueue<>(new NodeComparator());

        // Create leaf nodes and add to PriorityQueue
        for (int i = 0; i < chars.length; i++) {
            pq.add(new Node(chars[i], freqs[i]));
        }

        // Build the Huffman Tree
        while (pq.size() > 1) {
            Node left = pq.poll();
            Node right = pq.poll();
            Node newNode = new Node('-', left.freq + right.freq);
            newNode.left = left;
            newNode.right = right;
            pq.add(newNode);
        }

        // Root of the Huffman Tree
        Node root = pq.poll();

        // Generate and print Huffman Codes
        StringBuilder result = new StringBuilder();
        generateCodes(root, "", result);
        System.out.println("Huffman Codes:\n" + result.toString());
    }

    public static void main(String[] args) {
        char[] chars = { 'R', 'O', 'N', 'A', 'K' };
        int[] freqs= { 10, 15, 30, 40, 60 };
        huffmanEncode(chars, freqs);
    }
}
