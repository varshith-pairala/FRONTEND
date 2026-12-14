package com.varshith.ThirdProject;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {
    @GetMapping("/contact")
    String contact(Model model){
        String name = "Varshith";
        String email = "varshith@gmail.com";
        String phone = "1234567890";
        model.addAttribute("name", name);
        model.addAttribute("email", email);
        model.addAttribute("phone", phone);
        return "contact";
    }
     @GetMapping("/about")
    String about(){
        Student student = new Student("varshith", "varshith@gmail.com", "1234567890");
        return "about";
    }
    @GetMapping("/home")
    String gethome(){
        return "home";
    }
}
