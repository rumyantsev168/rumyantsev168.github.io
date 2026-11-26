#include <stdio.h>
#include <math.h>

int is_prime(int);
void factor(int);

int main(void) {
    int x;
    printf("enter x: ");
    if (scanf("%d", &x) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    factor(x);
    return 0;
}

int is_prime(int x) {
    for (int i = 2; i < ceil(sqrt(x))+1; i++) {
        if (x % i == 0) return 0;
    }
    return 1;
}

void factor(int x) {
    int c, t = x;
    if (is_prime(x)) {
        printf("%d\n", x);
        return;
    }
    for (int i = 2; i < x; i++) {
        c = 0;
        while (t % i == 0) {
            c += 1;
            t /= i;
        }
        if (c) {
            if (c > 1) {
                printf("%d^%d ", i, c);
            } else {
                printf("%d ", i);
            }
        }
    }
    printf("\n");
    return;
}
