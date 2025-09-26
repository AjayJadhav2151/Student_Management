package com.example.demo.Entities;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "student_management")
public class StudentManagement {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int studid;	
	@Column(name = "studname", nullable = false)
	String studname;	
	@Column(name = "studemail", nullable = false, unique = true)
	String studemail;
	@Column(name = "highereducation", nullable = false)
	String highereducation;
	@Column(name = "DOB")
	LocalDate DOB; 

	public StudentManagement() {
		super();
	}
	
	public StudentManagement(String studname, String studemail, String highereducation, LocalDate DOB) {
		super();
		this.studname = studname;
		this.studemail = studemail;
		this.highereducation = highereducation;
		this.DOB = DOB;
	}
	public int getStudid() {
		return studid;
	}
	public void setStudid(int studid) {
		this.studid = studid;
	}
	public String getStudname() {
		return studname;
	}
	public void setStudname(String studname) {
		this.studname = studname;
	}
	public String getStudemail() {
		return studemail;
	}
	public void setStudemail(String studemail) {
		this.studemail = studemail;
	}
	public String getHighereducation() {
		return highereducation;
	}
	public void setHighereducation(String highereducation) {
		this.highereducation = highereducation;
	}
	public LocalDate getDOB() {
		return DOB;
	}
	public void setDOB(LocalDate DOB) {
		this.DOB = DOB;
	}
}
