window.TRANSCRIPT_TERMINAL={
  "SPRING-040": [
    [
      "note",
      "Browser: open https://start.spring.io/"
    ],
    [
      "note",
      "Choose Maven / Java / Boot 3.2.5 / Jar / Java 21 / Spring Web."
    ]
  ],
  "SPRING-042": [
    [
      "note",
      "Browser: Generate demo-app ZIP."
    ],
    [
      "note",
      "Extract archive; open project in IntelliJ IDEA Community."
    ],
    [
      "note",
      "IDE imports Maven project."
    ]
  ],
  "SPRING-043": [
    [
      "note",
      "IDE: dependency tree / external libraries."
    ],
    [
      "output",
      "Jackson • Micrometer • embedded Tomcat • Spring Boot • Spring Framework (described, not exact tree)"
    ]
  ],
  "SPRING-047": [
    [
      "note",
      "IDE Run: DemoAppApplication.main()"
    ],
    [
      "output",
      "Spring Boot startup banner (described)"
    ],
    [
      "output",
      "Embedded Tomcat started; inspect actual listening port in logs."
    ]
  ],
  "SPRING-048": [
    [
      "note",
      "Browser GET http://localhost:<logged-port>/"
    ],
    [
      "output",
      "Hello World Welcome to Telusko (normalized transcription)"
    ]
  ],
  "SPRING-050": [
    [
      "note",
      "Browser: Generate my-app with no optional dependencies."
    ],
    [
      "note",
      "Extract ZIP and open in IntelliJ Community."
    ]
  ],
  "SPRING-055": [
    [
      "note",
      "IDE Run: manual new Dev()"
    ],
    [
      "output",
      "Working on this awesome project"
    ]
  ],
  "SPRING-057": [
    [
      "error",
      "variable obj might not have been initialized (normalized diagnostic)"
    ]
  ],
  "SPRING-059": [
    [
      "note",
      "IDE Run: Dev obj = null"
    ],
    [
      "error",
      "NullPointerException at obj.build() (normalized)"
    ]
  ],
  "SPRING-062": [
    [
      "note",
      "IDE Run: context.getBean(Dev.class)"
    ],
    [
      "error",
      "No qualifying bean of type 'com.telusko.myapp.Dev' available (normalized)"
    ]
  ],
  "SPRING-065": [
    [
      "note",
      "IDE Run: @Component + getBean(Dev.class)"
    ],
    [
      "output",
      "Working on this awesome project"
    ]
  ],
  "SPRING-068": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "error",
      "NullPointerException at laptop.compile() (normalized)"
    ]
  ],
  "SPRING-070": [
    [
      "note",
      "IDE Run: manual Laptop"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-073": [
    [
      "note",
      "IDE Run: @Autowired field"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-075": [
    [
      "note",
      "IDE Run: single constructor, no @Autowired"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-077": [
    [
      "note",
      "IDE Run: no injection point"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "error",
      "NullPointerException at laptop.compile() (normalized)"
    ]
  ],
  "SPRING-079": [
    [
      "note",
      "IDE Run: setter without @Autowired"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "error",
      "NullPointerException at laptop.compile() (normalized)"
    ]
  ],
  "SPRING-081": [
    [
      "note",
      "IDE Run: annotated setter"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-086": [
    [
      "note",
      "IDE Run: Computer -> Laptop"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-088": [
    [
      "note",
      "IDE Run: two @Component Computer implementations"
    ],
    [
      "error",
      "APPLICATION FAILED TO START"
    ],
    [
      "error",
      "Field comp in Dev required a single bean, but 2 were found: desktop, laptop (normalized)"
    ]
  ],
  "SPRING-090": [
    [
      "note",
      "Described alternative; separate run not confirmed."
    ],
    [
      "output",
      "Expected: Computer resolves to Laptop"
    ]
  ],
  "SPRING-093": [
    [
      "note",
      "IDE Run: Desktop only"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs but faster"
    ]
  ],
  "SPRING-095": [
    [
      "note",
      "IDE Run: Laptop @Primary, Desktop @Component"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-097": [
    [
      "note",
      "IDE Run: both beans @Primary"
    ],
    [
      "error",
      "More than one 'primary' bean found among candidates (normalized)"
    ]
  ],
  "SPRING-101": [
    [
      "note",
      "IDE Run: @Qualifier(\"laptop\")"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs"
    ]
  ],
  "SPRING-103": [
    [
      "note",
      "IDE Run: @Qualifier(\"desktop\")"
    ],
    [
      "output",
      "Working on this awesome project"
    ],
    [
      "output",
      "Compiling with 44 bugs but faster"
    ]
  ],
  "SPRING-105": [
    [
      "note",
      "IDE: New Project → Maven Archetype → Internal → Quickstart"
    ],
    [
      "note",
      "Create demo-spring in a new window; JDK 21"
    ]
  ],
  "SPRING-109": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "output",
      "Working on the awesome project"
    ]
  ],
  "SPRING-110": [
    [
      "note",
      "IDE: Spring types not available before dependency installation."
    ]
  ],
  "SPRING-112": [
    [
      "note",
      "Browser: Maven repository → spring-context 6.1.6"
    ],
    [
      "note",
      "IDE: Load Maven Changes; resolve Spring dependency"
    ],
    [
      "note",
      "Autocomplete/import difficulty described; exact IDE diagnostic unavailable"
    ]
  ],
  "SPRING-114": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "error",
      "BeanFactory not initialized or already closed (normalized)"
    ]
  ],
  "SPRING-116": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "error",
      "Classpath resource spring.xml cannot be opened because it does not exist (normalized)"
    ]
  ],
  "SPRING-118": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "error",
      "XML parsing error: Premature end of file, line 1 column 1 (normalized)"
    ]
  ],
  "SPRING-121": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "error",
      "Cannot find declaration of element 'beans' (normalized)"
    ]
  ],
  "SPRING-123": [
    [
      "note",
      "Browser: search Spring 6 bean XML configuration; copy namespace/schema example"
    ],
    [
      "note",
      "IDE Run"
    ],
    [
      "error",
      "XML parsing failure near first line (exact diagnostic and character unknown)"
    ]
  ],
  "SPRING-125": [
    [
      "note",
      "IDE Run App.main()"
    ],
    [
      "output",
      "Working on the awesome project"
    ]
  ],
  "SPRING-130": [
    [
      "note",
      "IDE Run: context startup only"
    ],
    [
      "output",
      "Dev Constructor"
    ]
  ],
  "SPRING-132": [
    [
      "note",
      "IDE Run: context startup only"
    ],
    [
      "output",
      "Dev Constructor"
    ],
    [
      "output",
      "Laptop Constructor"
    ]
  ],
  "SPRING-134": [
    [
      "note",
      "IDE Run: context startup only"
    ],
    [
      "output",
      "Dev Constructor"
    ],
    [
      "output",
      "Dev Constructor"
    ],
    [
      "output",
      "Laptop Constructor"
    ]
  ],
  "SPRING-137": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "0 (age; constructor messages precede it)"
    ]
  ],
  "SPRING-139": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "8"
    ]
  ],
  "SPRING-141": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "18"
    ]
  ],
  "SPRING-143": [
    [
      "error",
      "IDE/compiler: age has private access in Dev (normalized)"
    ]
  ],
  "SPRING-146": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "18"
    ]
  ],
  "SPRING-148": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "0"
    ]
  ],
  "SPRING-150": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "12"
    ]
  ],
  "SPRING-152": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "0"
    ]
  ],
  "SPRING-155": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "12"
    ]
  ],
  "SPRING-158": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "Dev one"
    ],
    [
      "output",
      "Laptop Constructor"
    ],
    [
      "output",
      "14"
    ]
  ],
  "SPRING-163": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "Dev Constructor"
    ],
    [
      "output",
      "Laptop Constructor"
    ],
    [
      "output",
      "Working on the awesome project"
    ],
    [
      "error",
      "Cannot invoke Laptop.compile() because this.laptop is null (normalized)"
    ]
  ],
  "SPRING-165": [
    [
      "note",
      "IDE Run"
    ],
    [
      "error",
      "Invalid property 'laptop' of bean class Dev: Bean property 'laptop' is not writable (normalized)"
    ]
  ],
  "SPRING-167": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "Dev Constructor"
    ],
    [
      "output",
      "Laptop Constructor"
    ],
    [
      "output",
      "Working on the awesome project"
    ],
    [
      "output",
      "Compiling"
    ]
  ],
  "SPRING-170": [
    [
      "note",
      "IDE Run"
    ],
    [
      "output",
      "Laptop Constructor"
    ],
    [
      "output",
      "Dev one"
    ],
    [
      "output",
      "Working on the awesome project"
    ],
    [
      "output",
      "Compiling"
    ]
  ]
};
