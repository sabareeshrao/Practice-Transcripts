package com.telusko.myapp;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;

@Component
public class Dev {
    @Autowired
    private Laptop laptop;
    public void build() {
        System.out.println("Working on this awesome project");
        laptop.compile();
    }
}
