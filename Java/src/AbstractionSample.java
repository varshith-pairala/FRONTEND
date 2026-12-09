public class AbstractionSample {
    public static void main(String[] args) {
        // Test t = new Test();
        Test ct = new GrandChildTest();
        ct.display();
        ct.display2();
    }
    
}

interface Test
{
     abstract void display();
     abstract void display2();
     
}
abstract class ChildTest implements Test
{
    @Override
   public void display()
    {
        System.out.println("implementing the abstract display method");
    }
 
}
class GrandChildTest extends ChildTest
{

    @Override
    public void display2() {
        System.out.println("implementing the abstract display2 method");
     }
    
}



interface TestInterface
{
     int x =10 ;
     void display();

}