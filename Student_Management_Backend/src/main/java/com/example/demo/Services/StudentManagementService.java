package com.example.demo.Services;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entities.StudentManagement;
import com.example.demo.Repository.StudentManagementRepo;

@Service
public class StudentManagementService {

	@Autowired
	StudentManagementRepo smr;
	
	public List<StudentManagement> getstudent()
	{
		return smr.findAll();
	}
	
	public StudentManagement getbyid(int id)
	{
//		StudentManagement s = null;
		Optional<StudentManagement> osm = smr.findById(id);
//		try
//		{
//			s= osm.get();
//		}
//		catch (NoSuchElementException e) {
//			s = null;
//		}
//		return s;
		return osm.orElse(null);
	}
	
	public StudentManagement savestudent(StudentManagement obj)
	{
		return smr.save(obj);
	}
	

	public StudentManagement removebyid(int id)
	{
		Optional<StudentManagement> osm = smr.findById(id);
		if(osm.isPresent())
		{
			StudentManagement s = osm.get();
			smr.deleteById(id);
			return s;
		}
		return null;
	}
	
	public StudentManagement updatebyid(int id, StudentManagement newDatails)
	{
		Optional<StudentManagement> osm = smr.findById(id);
		if(osm.isPresent())
		{
			StudentManagement old = osm.get();
			
			old.setStudname(newDatails.getStudname());
			old.setStudemail(newDatails.getStudemail());
			old.setHighereducation(newDatails.getHighereducation());
			old.setDOB(newDatails.getDOB());
			
			return smr.save(old);
		}
		return null;
	}
}
