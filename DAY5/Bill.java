import java.util.Scanner;
public class Bill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        float bill=50;
        System.out.println("enter no of units");
        float units =sc.nextFloat();
        if(units<=100){
            System.out.println("bill is "+bill+" (fixed charge 50 rupees applied)");
        }
        else if(units<=200&&units>100){
            bill+=(2.5*units);
            System.out.println("bill is "+bill+" (fixed charge 50 rupees applied)");

        }
        else if(units<=300&&units>200){
            bill+=(4.0*units);
            System.out.println("bill is "+bill+" (fixed charge 50 rupees applied)");
        }
        else{
            bill+=(6.0*units);
            System.out.println("bill is "+bill+" (fixed charge 50 rupees applied)");
        }
    }
}
