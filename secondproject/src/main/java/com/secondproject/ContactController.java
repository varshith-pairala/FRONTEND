package com.SecondProject;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;
@Controller
public class ContactController {
    @GetMapping("/test")
    @ResponseBody
    String getTestPage()
    {
        return "welcome to test page";
    }
}
