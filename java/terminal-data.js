window.TRANSCRIPT_TERMINAL={
  "JAVA-CORE-008": [
    [
      "command",
      "$ java --version"
    ],
    [
      "output",
      "Java 17.x (course baseline; exact build not supplied)"
    ]
  ],
  "JAVA-CORE-009": [
    [
      "command",
      "$ javac --version"
    ],
    [
      "output",
      "javac 17.x (illustrative version output)"
    ]
  ],
  "JAVA-CORE-010": [
    [
      "note",
      "Windows: add the installed JDK bin directory to PATH, then reopen the terminal."
    ]
  ],
  "JAVA-CORE-011": [
    [
      "command",
      "$ java --version"
    ],
    [
      "output",
      "Java 17.x"
    ],
    [
      "command",
      "$ javac --version"
    ],
    [
      "output",
      "javac 17.x"
    ]
  ],
  "JAVA-CORE-012": [
    [
      "note",
      "Working directory: course/"
    ]
  ],
  "JAVA-CORE-013": [
    [
      "note",
      "Hello.java created in the editor."
    ]
  ],
  "JAVA-CORE-014": [
    [
      "command",
      "$ jshell"
    ],
    [
      "output",
      "JShell session started (Java 17 baseline)."
    ]
  ],
  "JAVA-CORE-015": [
    [
      "command",
      "jshell> 2 + 3"
    ],
    [
      "output",
      "5"
    ]
  ],
  "JAVA-CORE-016": [
    [
      "command",
      "jshell> 9 - 6"
    ],
    [
      "output",
      "3"
    ]
  ],
  "JAVA-CORE-017": [
    [
      "command",
      "jshell> print(6);"
    ],
    [
      "error",
      "Error: cannot find symbol — method print(int) (reconstructed diagnostic)."
    ]
  ],
  "JAVA-CORE-018": [
    [
      "command",
      "jshell> System.out.print(6);"
    ],
    [
      "output",
      "6"
    ]
  ],
  "JAVA-CORE-019": [
    [
      "command",
      "jshell> System.out.println(\"Hello World\");"
    ],
    [
      "output",
      "Hello World"
    ]
  ],
  "JAVA-CORE-020": [
    [
      "note",
      "Returning from JShell to the Java source file."
    ]
  ],
  "JAVA-CORE-021": [
    [
      "command",
      "$ javac Hello.java"
    ],
    [
      "error",
      "Compilation failed: standalone statement outside a class (reconstructed diagnostic)."
    ]
  ],
  "JAVA-CORE-028": [
    [
      "note",
      "Hello.java now contains a complete class and main method."
    ]
  ],
  "JAVA-CORE-029": [
    [
      "command",
      "$ javac Hello.java"
    ],
    [
      "output",
      "Compilation successful; Hello.class generated (no console output on successful javac)."
    ]
  ],
  "JAVA-CORE-030": [
    [
      "command",
      "$ java Hello"
    ],
    [
      "output",
      "Hello World"
    ]
  ]
};
