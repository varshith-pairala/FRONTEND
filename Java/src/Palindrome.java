import java.util.Scanner;
public class Palindrome{
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("enter a number");
        int n= sc.nextInt();
        System.out.println(" original number:"+n);
        int temp=n;
        int rev=0;
        while(n>0){
            int rem =n%10;
            rev = rev *10+ rem;
            n =n/10;
        }
        System.out.println(" reverse number:"+rev);
        if(rev==temp){
            System.out.println("it is a plaindorme");
        }
        else{
            System.out.println("not a palindrome");
        }
        sc.close();
    }
}