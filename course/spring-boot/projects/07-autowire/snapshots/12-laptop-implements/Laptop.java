package com.telusko.myapp;

import org.springframework.stereotype.Component;

@Component
public class Laptop implements Computer {
    @Override
    public void compile() {
        System.out.println("Compiling with 44 bugs");
    }
}
