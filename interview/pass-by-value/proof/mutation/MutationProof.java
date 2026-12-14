public class MutationProof {
    static class Box {
        int value;
        Box(int value) { this.value = value; }
    }
    static void mutate(Box copy) {
        copy.value = 50;
        System.out.println("inside=" + copy.value);
    }
    public static void main(String[] args) {
        Box original = new Box(10);
        System.out.println("before=" + original.value);
        mutate(original);
        System.out.println("after=" + original.value);
        if (original.value != 50) throw new AssertionError("mutation missing");
    }
}
