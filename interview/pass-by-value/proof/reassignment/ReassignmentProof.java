public class ReassignmentProof {
    static class Box {
        int value;
        Box(int value) { this.value = value; }
    }
    static void reassign(Box copy) {
        copy = new Box(50);
        System.out.println("inside=" + copy.value);
    }
    public static void main(String[] args) {
        Box original = new Box(10);
        Box alias = original;
        System.out.println("before=" + original.value);
        reassign(original);
        System.out.println("after=" + original.value);
        System.out.println("same object=" + (original == alias));
        if (original != alias || original.value != 10) throw new AssertionError("caller reference changed");
    }
}
