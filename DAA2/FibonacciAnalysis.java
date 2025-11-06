import java.util.Scanner;

// public class FibonacciAnalysis {

//     static int COUNT = 0; // To count steps

//     // Non-Recursive (Iterative) Fibonacci
//     static void iterativeFibonacci(int n) {
//         COUNT = 0;
//         int first = 0, second = 1, next;

//         System.out.print("Iterative Fibonacci Series: ");
//         for (int i = 0; i < n; i++) {
//             System.out.print(first + " ");
//             COUNT++;
//             next = first + second;
//             COUNT++;
//             first = second;
//             COUNT++;
//             second = next;
//             COUNT++;
//         }
//         System.out.println("\nSteps (Iterative): " + COUNT);
//     }

//     // Recursive Fibonacci Function
//     static int recursiveFibo(int n) {
//         COUNT++;
//         if (n <= 1)
//             return n;
//         return recursiveFibo(n - 1) + recursiveFibo(n - 2);
//     }

//     // Recursive Fibonacci Series
//     static void recursiveFibonacci(int n) {
//         COUNT = 0;
//         System.out.print("Recursive Fibonacci Series: ");
//         for (int i = 0; i < n; i++) {
//             System.out.print(recursiveFibo(i) + " ");
//         }
//         System.out.println("\nSteps (Recursive): " + COUNT);
//     }

//     // Main Function
//     public static void main(String[] args) {
//         Scanner sc = new Scanner(System.in);
//         System.out.print("Enter number of terms: ");
//         int n = sc.nextInt();

//         iterativeFibonacci(n);
//         System.out.println();
//         recursiveFibonacci(n);

//         sc.close();
//     }
// }


public class FibonacciAnalysis{

    static int COUNT = 0;

    public static void iterativeFibonnaci(int num){
        COUNT = 0;
        int first = 0;
        int second = 1;
        int next;

        System.out.println("Non - Recursive fibonacci sequence :");

        for(int i = 0 ; i < num ; i++){
            System.out.print(first + " ");
            COUNT++;
            next = first + second;
            COUNT++;
            first = second;
            COUNT++;
            second = next;
            COUNT++;
        }

        System.out.println();
        System.out.println("Number of steps : " + COUNT);

    }

    static int recursiveFibo(int num){
        COUNT ++;
        if(num <= 1){
            return num;
        }
        
        return recursiveFibo(num - 1) + recursiveFibo(num - 2);
    }

    public static void recursiveFibonacci(int num){

        COUNT = 0;

        System.out.println("Recursive fibonacci sequence :");

        for(int i = 0 ; i < num ; i++){
            System.out.print(recursiveFibo(i));
        }

        System.out.println();
       System.out.println("Number of steps : " + COUNT);
    }

    public static void main(String[] args){

        Scanner input = new Scanner(System.in);
        System.out.print("Enter number of terms : ");
        int num = input.nextInt();

        iterativeFibonnaci(num);

        System.out.println();

        recursiveFibonacci(num);

       input.close();
    }
}