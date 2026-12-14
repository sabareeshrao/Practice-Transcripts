package com.telusko.myapp;

public class Laptop implements Computer {
    @Override
    public void compile() {
        System.out.println("Compiling with 44 bugs");
    }
}
