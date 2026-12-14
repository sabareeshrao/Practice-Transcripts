package com.telusko.myapp;

import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;

@Component
public class Dev {
    @Autowired
    @Qualifier("desktop")
    private Computer comp;
    public void build() {
        System.out.println("Working on this awesome project");
        comp.compile();
    }
}
