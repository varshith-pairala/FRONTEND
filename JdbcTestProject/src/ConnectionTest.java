import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class ConnectionTest{
    public static void main(String[] args) {
       String url = "jdbc:mysql://localhost:3306/vce";
         String username = "root";
         String password = "root";

         Connection connection = null;
         try {
            connection = DriverManager.getConnection(url, username, password);
            if (connection != null) {
                System.out.println("Connected to the database!");
            } else {
                System.out.println("Failed to make connection!");
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}