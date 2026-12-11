import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
public class Update{
    public static void main(String[] args) {
         String url = "jdbc:mysql://localhost:3306/vce";
         String username = "root";
         String password = "root";

         Connection connection = null;

         try
         {
            connection  = DriverManager.getConnection(url, username, password);

            String query = "select * from students";

            Statement statement = connection.createStatement();
            ResultSet resultSet = statement.executeQuery(query);

            while (resultSet.next()) {
                int id = resultSet.getInt("id");
                String name = resultSet.getString("name");
                String branch = resultSet.getString("branch");

                System.out.println("ID: " + id + ", Name: " + name + ", Branch" + branch );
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
            }p
        }
    }
    }
