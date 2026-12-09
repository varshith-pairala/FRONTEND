public class EmcapsulationD1 {
    public static void main(String[] args) {
        cat c= new cat();
        c.makeSound();
        a c2 = new C();
        System.out.println(c2.x);
        System.out.println(c2.y);
       
    }
}
class Animal
{
    void makeSound()
    {
        //empty
    }
}
class cat extends Animal
    {
        @Override
        void makeSound()
        {
            System.out.println("cat meow");
        }

    }
class a{
    int x=10;
    int y=20;
}
class b extends a{
    int x=100;
    int y=200;
    int z=300;

}
class C extends b{
    int y=500;
    int z=1000;
    int p=3000;
}