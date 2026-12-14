package com.telusko.myapp;

import org.springframework.stereotype.Component;

@Component
public class Dev {
    private Laptop laptop;
    public void setLaptop(Laptop laptop) {
        this.laptop = laptop;
    }

    public void build() {
        System.out.println("Working on this awesome project");
        laptop.compile();
    }
}
