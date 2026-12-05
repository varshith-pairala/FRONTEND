import java.util.Scanner;
public class SimInt{
    public static void main(String[] args) {
        Scanner sc= new Scanner(System.in);
        System.out.println("enter principle amount");
        float p= sc.nextFloat();
        System.out.println("enter time period in months");
        float t= sc.nextFloat();
        System.out.println("enter rate of intrest");
        float r= sc.nextFloat();
        float intrest=((p*t*r)/100);
        System.out.println("simple intrest= "+intrest);
        sc.close();

    }
}
