package com.telusko.myapp;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;

@Component
public class Dev {
    private Laptop laptop;
    @Autowired
    public void setLaptop(Laptop laptop) {
        this.laptop = laptop;
    }

    public void build() {
        System.out.println("Working on this awesome project");
        laptop.compile();
    }
}
