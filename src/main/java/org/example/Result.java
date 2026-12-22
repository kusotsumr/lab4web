package org.example;

public record Result(double x, double y, int r, boolean hit) {
    public Result(double x, double y, int r) {
        this(x, y, r, isHit(x, y, r));
    }

    private static boolean isHit(double x, double y, int r) {
        double half = r / 2.0;
        boolean triangle = x >= -r && x <= 0 && y >= 0 && y <= (x + r) / 2;
        boolean circle = x >= 0 && y >= 0 && x * x + y * y <= half * half;
        boolean rectangle = x >= 0 && x <= half && y >= -r && y <= 0;
        return triangle || circle || rectangle;
    }
}
