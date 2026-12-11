import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class Insert{
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/vce";
         String username = "root";
         String password = "root";

         Connection connection = null;

         try {
            connection = DriverManager.getConnection(url, username, password);
            String query = "insert into students values(128,'sai','csm')";

            Statement statement = connection.createStatement();
            int row =  statement.executeUpdate(query);
            if(row>0){
                System.out.println("A new student has been inserted successfully.");
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            if (connection != null) {
                try {
                    connection.close();
                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        }
    }
}