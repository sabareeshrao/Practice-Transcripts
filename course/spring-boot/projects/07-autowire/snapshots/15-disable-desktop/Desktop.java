package com.telusko.myapp;

public class Desktop implements Computer {
    @Override
    public void compile() {
        System.out.println("Compiling with 44 bugs but faster");
    }
}
