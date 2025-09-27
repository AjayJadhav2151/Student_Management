package com.example.demo.Controllers;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.example.demo.Entities.StudentManagement;
import com.example.demo.Services.StudentManagementService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("/student")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentManagementController {

	@Autowired
	StudentManagementService sms;
	
	@GetMapping("/allstudents")
	public List<StudentManagement> getall()
	{
		return sms.getstudent();
	}
	
	 @GetMapping("/findbyid/{studid}")
	  public Object getById(@PathVariable("studid") int id) {
	        StudentManagement student = sms.getbyid(id);
	        if (student == null) {
	            return "No ID Found";
	        }
	        return student;
	    }

//	@GetMapping("/findbyid")
//	public Object getbyid(@RequestParam("studid") int id) {
//	    StudentManagement student = sms.getbyid(id);
//	    if(student == null) {
//	        return "No ID Found";
//	    }
//	    return student;
//	}

	 @PostMapping("/save")
	 public StudentManagement savestudent(@RequestBody StudentManagement obj) {
	 	return sms.savestudent(obj);
	 }
	 
	 @DeleteMapping("/delete/{studid}")
	 public Object deletestudent(@PathVariable("studid") int id)
	 {
		 StudentManagement student = sms.removebyid(id);
	        if (student == null) {
	            return "No ID Found";
	        }
	        return student;
	 }
	 
	 @PutMapping("/update/{studid}")
	 public Object updatestudent(@PathVariable("studid") int id, @RequestBody StudentManagement obj)
	 {
		 StudentManagement updated = sms.updatebyid(id, obj);
	        if (updated == null) {
	            return "No ID Found";
	        }
	        return updated;
	 }
}
