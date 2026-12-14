window.DEEPRESEARCH_SOURCE_PARTS={
  "primitive/PrimitiveProof.java": {
    "text": "public class PrimitiveProof {\n    static void modify(int value) {\n        value = 50;\n        System.out.println(\"inside=\" + value);\n    }\n    public static void main(String[] args) {\n        int number = 10;\n        System.out.println(\"before=\" + number);\n        modify(number);\n        System.out.println(\"after=\" + number);\n        if (number != 10) throw new AssertionError(\"primitive changed\");\n    }\n}\n"
  },
  "primitive/Terminal.txt": {
    "text": "cd primitive\njavac --release 17 PrimitiveProof.java\njava PrimitiveProof\n"
  },
  "mutation/MutationProof.java": {
    "text": "public class MutationProof {\n    static class Box {\n        int value;\n        Box(int value) { this.value = value; }\n    }\n    static void mutate(Box copy) {\n        copy.value = 50;\n        System.out.println(\"inside=\" + copy.value);\n    }\n    public static void main(String[] args) {\n        Box original = new Box(10);\n        System.out.println(\"before=\" + original.value);\n        mutate(original);\n        System.out.println(\"after=\" + original.value);\n        if (original.value != 50) throw new AssertionError(\"mutation missing\");\n    }\n}\n"
  },
  "mutation/Terminal.txt": {
    "text": "cd ../mutation\njavac --release 17 MutationProof.java\njava MutationProof\n"
  },
  "reassignment/ReassignmentProof.java": {
    "text": "public class ReassignmentProof {\n    static class Box {\n        int value;\n        Box(int value) { this.value = value; }\n    }\n    static void reassign(Box copy) {\n        copy = new Box(50);\n        System.out.println(\"inside=\" + copy.value);\n    }\n    public static void main(String[] args) {\n        Box original = new Box(10);\n        Box alias = original;\n        System.out.println(\"before=\" + original.value);\n        reassign(original);\n        System.out.println(\"after=\" + original.value);\n        System.out.println(\"same object=\" + (original == alias));\n        if (original != alias || original.value != 10) throw new AssertionError(\"caller reference changed\");\n    }\n}\n"
  },
  "reassignment/Terminal.txt": {
    "text": "cd ../reassignment\njavac --release 17 ReassignmentProof.java\njava ReassignmentProof\n"
  },
  "Conclusion.txt": {
    "text": "Primitive: 10 -> 50 inside -> 10 after\nMutation: 10 -> 50 inside -> 50 after\nReassignment: 10 -> 50 inside -> 10 after; same object=true\nJava is always pass-by-value.\nPrimitive arguments copy primitive values.\nObject arguments copy reference values.\nMutating a shared object is not rebinding the caller's reference.\n"
  }
};
