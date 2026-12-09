public class AbstractionDemo1{
    public static void main(String[] args) {
        Test c =new GrandChild();
        c.display();
    }

}
abstract class Test
{
    abstract void display();
    abstract void display2();
}
abstract class ChildTest extends Test{
    @Override
    void display(){
        System.out.println("hello");
    }
    }
class GrandChild extends ChildTest{
 void display2(){
 }
}