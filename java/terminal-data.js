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
      "Open Windows Environment Variables; add the installed JDK bin folder to the existing PATH list."
    ],
    [
      "note",
      "Save the settings. Do not replace existing PATH entries."
    ]
  ],
  "JAVA-CORE-011": [
    [
      "note",
      "Open VS Code's integrated terminal."
    ],
    [
      "command",
      "$ javac --version"
    ],
    [
      "output",
      "Compiler resolves successfully (version check reconstructed; exact arguments not shown)."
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
      "note",
      "Reuse the prior command by typing it again or using the up-arrow history; exact keypress not confirmed."
    ],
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
      "Hello.java:1: error: class, interface, enum, or record expected"
    ],
    [
      "error",
      "System.out.println(\"Hello World\");"
    ],
    [
      "error",
      "^"
    ],
    [
      "error",
      "1 error"
    ],
    [
      "note",
      "Diagnostic reproduced locally with javac 21 --release 17; exact video diagnostic unknown."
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
      "note",
      "No console output on success. Hello.class is generated; next step reveals it in the explorer."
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
  ],
  "JAVA-CORE-034": [
    [
      "note",
      "Reopen Command Prompt after updating PATH."
    ],
    [
      "command",
      "$ javac --version"
    ],
    [
      "output",
      "javac 17.x (illustrative version)"
    ]
  ],
  "JAVA-CORE-035": [
    [
      "note",
      "VS Code integrated terminal — course/"
    ],
    [
      "command",
      "$ java --version"
    ],
    [
      "output",
      "Java 17.x (illustrative)"
    ],
    [
      "command",
      "$ javac --version"
    ],
    [
      "output",
      "javac 17.x (illustrative)"
    ]
  ],
  "JAVA-CORE-036": [
    [
      "note",
      "Attempt to clear screen (exact command not recoverable)."
    ],
    [
      "error",
      "Screen clear did not work; exact diagnostic unavailable."
    ]
  ],
  "JAVA-CORE-037": [
    [
      "note",
      "Previous JShell session is replaced; exact exit command not provided."
    ],
    [
      "command",
      "$ jshell"
    ],
    [
      "output",
      "New JShell session started (reconstructed)."
    ]
  ],
  "JAVA-CORE-038": [
    [
      "note",
      "A second string is printed; its exact wording is unavailable. Placeholder shown below."
    ],
    [
      "command",
      "jshell> System.out.println(\"<another text>\");"
    ],
    [
      "output",
      "<another text> (illustrative placeholder)"
    ]
  ],
  "JAVA-CORE-039": [
    [
      "note",
      "Terminal screen cleared before compilation (exact command not supplied)."
    ]
  ],
  "JAVA-CORE-040": [
    [
      "note",
      "Hello.class exists in the output folder. Locally verified: 415 bytes, Java 17 class-file major version 61."
    ]
  ]
};
