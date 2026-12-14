public class PrimitiveProof {
    static void modify(int value) {
        value = 50;
        System.out.println("inside=" + value);
    }
    public static void main(String[] args) {
        int number = 10;
        System.out.println("before=" + number);
        modify(number);
        System.out.println("after=" + number);
        if (number != 10) throw new AssertionError("primitive changed");
    }
}
