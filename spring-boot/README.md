# Spring 6 / Spring Boot — transcript simulator

All seven original source transcripts are archived unchanged under `transcripts/`. All seven are converted into sequential learning steps. Lessons 1–4 are conceptual; lessons 5–7 reproduce the narrated Initializr configuration, Java code, IDE runs, browser response and intentional failures. Source code is reconstructed from speech; exact original screen code, logs, dependency tree, package spelling and port are not verified. IDE Run actions are not invented shell commands. Code revisions appear as separate snapshots, not simultaneous project files. Working reconstructed project sources are provided in the relevant project folders; no Maven build or live Spring execution has been verified.

- 1. [1 What is Spring Framework.txt](transcripts/1%20What%20is%20Spring%20Framework.txt) — 11 steps
- 2. [2  Project for Spring Tutorial.txt](transcripts/2%20%20Project%20for%20Spring%20Tutorial.txt) — 15 steps
- 3. [3  Prerequisite and Tools required for Spring.txt](transcripts/3%20%20Prerequisite%20and%20Tools%20required%20for%20Spring.txt) — 9 steps
- 4. [4  IoC and DI in Spring.txt](transcripts/4%20%20IoC%20and%20DI%20in%20Spring.txt) — 12 steps
- 5. [5 What is Spring Boot.txt](transcripts/5%20What%20is%20Spring%20Boot.txt) — 20 steps
- 6. [6  Dependency Injection using Spring Boot.txt](transcripts/6%20%20Dependency%20Injection%20using%20Spring%20Boot.txt) — 28 steps
- 7. [7 Autowire using Spring Boot.txt](transcripts/7%20Autowire%20using%20Spring%20Boot.txt) — 62 steps

Existing SPRING lesson IDs and replay steps 1–26 preserved. Java simulator unchanged. Follow shared MENTOR-GUIDELINES.md.

## Replay v4

The active explorer now shows one evolving logical Java file; historical snapshots remain in the coordinate map and source archive. Use **Changes** and **Runtime** in the execution panel for line diffs and inferred bean state. See [AUDIT.md](AUDIT.md) for verification and limitations.

## Lessons 8–10 — Plain Spring Framework

- 8. [8 Spring without Boot.txt](transcripts/8%20Spring%20without%20Boot.txt) — 25 replay steps, starts at 158
- 9. [9 Spring XML Config.txt](transcripts/9%20Spring%20XML%20Config.txt) — 27 replay steps, starts at 183
- 10. [10 Constructor and Setter Injection in Spring.txt](transcripts/10%20Constructor%20and%20Setter%20Injection%20in%20Spring.txt) — 59 replay steps, starts at 210

A separate demo-spring project uses explicit Maven spring-context 6.1.6 and XML bean definitions. Java, POM, and XML revisions evolve in the same logical explorer; the runtime view models named beans, injected primitive values, references and configuration failures. Reconstructed final sources are in `course/spring-boot/projects/08-plain-spring/final/`. The empty XML, invalid schema and missing setter are intentional error stages. No live Maven execution is claimed.
