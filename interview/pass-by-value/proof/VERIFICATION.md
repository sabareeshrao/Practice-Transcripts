# Verification

Original educational experiments; not transcript-derived. Compiled separately with javac 21.0.12.1 using --release 17 and executed with OpenJDK 21.0.12.1. All processes returned exit code 0; all explicit AssertionError checks passed. Browser terminal is a replay, not a live shell.

Run from this proof directory:

```sh
(cd primitive && javac --release 17 PrimitiveProof.java && java PrimitiveProof)
(cd mutation && javac --release 17 MutationProof.java && java MutationProof)
(cd reassignment && javac --release 17 ReassignmentProof.java && java ReassignmentProof)
```

Primitive: before=10, inside=50, after=10.
Mutation: before=10, inside=50, after=50.
Reassignment: before=10, inside=50, after=10, same object=true.
