public class CheckedException{
    public static void main(String[] args) {
        CheckedException1 ce = new CheckedException1();
        try{ 
            ce.divide(10, 0);
        }
        catch(ArithmeticException e)
        {
            System.out.println(e.getMessage());
        }
    }
}

class CheckedException1 
{
    void divide(int a,int b) throws ArithmeticException
    {
        if(b == 0)
        {
            throw new ArithmeticException("cannot divide by zero");
        }
        System.out.println("result is "+(a/b));
    }
}