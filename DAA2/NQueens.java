import java.util.Scanner;

public class NQueens {
    static int N; // Size of the chessboard

    // Function to print the solution matrix
    static void printSolution(int[][] board) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                System.out.print(board[i][j] + " ");
            }
            System.out.println();
        }
    }

    // Function to check if a queen can be placed at board[row][col]
    static boolean isSafe(int[][] board, int row, int col) {
        // Check this column on the upper side // vertical up
        for (int i = 0; i < row; i++) {
            if (board[i][col] == 1)
                return false;
        }

        // Check upper diagonal on the left side // diagonal left
        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] == 1)
                return false;
        }

        // Check upper diagonal on the right side // diagonal right
        for (int i = row, j = col; i >= 0 && j < N; i--, j++) {
            if (board[i][j] == 1)
                return false;
        }

        return true;
    }

    // Recursive function to solve the N-Queens problem
    static boolean solveNQueens(int[][] board, int row) {
        // Base case: If all queens are placed
        if (row >= N)
            return true;

        // Try placing a queen in each column of the current row
        for (int col = 0; col < N; col++) {
            if (isSafe(board, row, col)) {
                board[row][col] = 1; // Place the queen

                // Recur to place the rest of the queens
                if (solveNQueens(board, row + 1))
                    return true;

                // Backtrack: Remove the queen
                board[row][col] = 0;
            }
        }

        return false; // No solution found
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter the size of the chessboard (N): ");
        N = sc.nextInt();

        int[][] board = new int[N][N];

        System.out.print("Enter row index (0 to " + (N - 1) + ") for first queen: ");
        int row = sc.nextInt();

        System.out.print("Enter column index (0 to " + (N - 1) + ") for first queen: ");
        int col = sc.nextInt();

        // Validate first position
        if (row < 0 || row >= N || col < 0 || col >= N) {
            System.out.println("Invalid position! Please enter indices within the board range.");
            sc.close();
            return;
        }

        // Place the first queen manually
        board[row][col] = 1;

        // Start solving from the next row if possible
        boolean solved = solveNQueens(board, (row == 0) ? 1 : 0);

        if (solved) {
            System.out.println("\nSolution found:");
            printSolution(board);
        } else {
            System.out.println("\nNo solution exists for the given first queen position.");
        }

        sc.close();
    }
}
