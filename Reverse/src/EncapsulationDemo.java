public class EncapsulationDemo {
    public static void main(String[] args) {
        Bank b = new Bank();
        // System.out.println(b.accNo); data is not accesible as it is
        //praivate
        b.setAccNo(12345);
        System.out.println(b.getAccNo());
        b.setName("varshith");
        System.out.println(b.getName());
        b.setBalance(555566);
        System.out.println(b.getBalance());
    }
}
class  Bank
{
    private int accNo;
    private String name;
    private float balance;

    void setAccNo(int accNo)
    {
        this.accNo = accNo;
    }
    int getAccNo()
    {
        return  this.accNo;
    }
    public float getBalance() {
        return balance;
    }
    public void setBalance(float balance) {
        this.balance = balance;
    }
    void setName(String name)
    {
        this.name=name;
    }
    String getName()
    {
        return this.name;
    }

}