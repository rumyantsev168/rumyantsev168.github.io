#include <stdio.h>
#include <stdlib.h>

long long int power(int, int);
int gcd(int, int);
int ord_10(int);
void fraction(int, int);

int main(void) {
    int m, n;
    printf("enter m: ");
    if (scanf("%d", &m) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    printf("enter n: ");
    if (scanf("%d", &n) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    fraction(m, n);
    return 0;
}

long long int power(int x, int y) {
    long long int res = 1;
    for (int i = 0; i < y; i++) {
        res *= x;
    }
    return res;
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

int ord_10(int n) {
    int k = 1;
    while (power(10, k) % n != 1) {
        k += 1;
        if (k > 18) {
            printf("too long!\n");
            exit(-1);
        }
    }
    return k;
}

void fraction(int m, int n) {
    int _m = m, _n = n, g = gcd(m, n);
    int a = 0, b = 0;
    int len_start, len_period;
    _m /= g; _n /= g;
    while (_n % 2 == 0) {
        _n /= 2;
        a += 1;
    }
    while (_n % 5 == 0) {
        _n /= 5;
        b += 1;
    }
    len_start = (a < b ? b : a);
    len_period = (_n == 1 ? 0 : ord_10(_n));
    if (!len_start && !len_period) {
        printf("%d\n", m/n);
        return;
    } else {
        printf("%d", m/n);
        if (len_start) {
            printf(".");
            for (int i = 1; i < len_start+1; i++) {
                printf("%d", ((int)(m*power(10, i))/n)%10);
            }
        }
        if (len_period) {
            printf("(");
            for (int i = 1; i < len_period+1; i++) {
                printf("%d", ((int)(m*power(10, len_start+i))/n)%10);
            }
            printf(")\n");
        }
    }
    return;
}
