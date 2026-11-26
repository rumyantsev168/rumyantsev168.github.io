#include <stdio.h>

int gcd(int, int);

int main(void) {
    int a, b;
    printf("enter two integers: ");
    if (scanf("%d %d", &a, &b) != 2) {
        printf("bad input!\n");
        return -1;
    }
    printf("gcd(%d, %d) is %d\n", a, b, gcd(a, b));
    return 0;
}

int gcd(int a, int b) {
    int m = a, n = b;
    while (m != n) {
        if (m > n) {
            m -= n;
        } else {
            n -= m;
        }
    }
    return m;
}
