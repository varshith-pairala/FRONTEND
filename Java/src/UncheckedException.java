public class UncheckedException {
    public static void main(String[] args) {
       
        System.out.println("hai");
         System.out.println("welcome to exceptions");
         try{
              System.out.println(1/0);
         }
         catch(ArithmeticException e){
            System.out.println("arithmetic exception occured");
         }
         finally{
            System.out.println("i execute always");
            System.out.println("something is important");
            System.out.println("bye");
         }
    }
}
