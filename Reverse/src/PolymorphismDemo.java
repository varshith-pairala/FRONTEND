public class PolymorphismDemo {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        c.add("varshith ","pairala");
        c.add(10,5);
        c.add(1.5f,2.5f);
    }
}
class Calculator
{
    void add(int x,int y){
        System.out.println(x+y);
    }
    void add(float x,float y){
        System.out.println(x+y);
    }
    void add(String x,String y){
        System.out.println(x+y);
    }
}