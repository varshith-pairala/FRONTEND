public class AbstractionDemo{
    public static void main(String[] args) {
        ChildTest c =new ChildTest();
        c.display();
    }

}
abstract class Test
{
    abstract void display();
    abstract void display2();
}
class ChildTest extends Test{
    @Override
    void display(){
        System.out.println("hello");
    }
    void display2(){
        System.out.println("hai");

    }
}