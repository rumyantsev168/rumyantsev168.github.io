#include <stdio.h>
#include <math.h>

int is_prime(int);
void get_primes(int);

int main(void) {
    int n;
    printf("enter n: ");
    if (scanf("%d", &n) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    get_primes(n);
    return 0;
}

int is_prime(int x) {
    for (int i = 2; i < ceil(sqrt(x))+1; i++) {
        if (x % i == 0) return 0;
    }
    return 1;
}

void get_primes(int n) {
    int x = 2, c = 0;
    for (;;) {
        if (is_prime(x)) {
            printf("%d\n", x);
            c += 1;
        }
        if (c == n) break;
        x += 1;
    }
    return;
}
