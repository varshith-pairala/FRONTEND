import java.util.Scanner;

public class Emi{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter Loan Amount  ");
        double p = sc.nextDouble();

        System.out.print("Enter annual rate  ");
        double R = sc.nextDouble();

        System.out.print("Enter Total Months (n): ");
        int n = sc.nextInt();

        // Monthly Rate
        double r =  R / (12 * 100);

        // EMI Formula
        double power = Math.pow(1 + r, n);
        double emi = p * r * power / (power - 1);

        System.out.println("Monthly EMI = " + emi);
        System.out.println("Total Pay = " + (emi * n));

        sc.close();
    }
}