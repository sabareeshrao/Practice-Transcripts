package com.telusko;

public class Dev {
    private int age;
    private Laptop laptop;

    public Dev() {
        System.out.println("Dev Constructor");
    }

    public Dev(int age) {
        this.age = age;
        System.out.println("Dev one");
    }

    public int getAge() {
        return age;
    }
    public void setAge(int age) {
        this.age = age;
    }

    public void build() {
        System.out.println("Working on the awesome project");
        // laptop.compile();
    }
}
