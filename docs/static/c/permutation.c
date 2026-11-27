#include <stdio.h>
#include <stdlib.h>

int check(int[], int);
int get_inver(int[], int);

int main(void) {
    int n; int* p;
    int inversions;
    printf("enter n: ");
    if (scanf("%d", &n) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    p = malloc(n*sizeof(int));
    if (!p) {
        printf("memory error!\n");
        return -1;
    }
    printf("enter permutation: ");
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &p[i]) != 1) {
            printf("input error!\n");
            return -1;
        }
    }
    switch (check(p, n)) {
        case 0:     printf("that's not a permutation!\n");
                    free(p);
                    return -1;
        case -1:    printf("memory error!\n");
                    free(p);
                    return -1;
    }
    inversions = get_inver(p, n);
    printf("%d inversions\n", inversions);
    printf("this permutation is %s\n", (inversions % 2 == 0 ? "even" : "odd"));
    free(p);
    return 0;
}

int check(int p[], int n) {
    int* temp = calloc(n, sizeof(int));
    if (!temp) {
        printf("memory error!\n");
        return -1;
    }
    for (int i = 0; i < n; i++) {
        if (p[i] < 1 || p[i] > n) return 0;
        temp[p[i]-1] += 1;
    }
    for (int i = 0; i < n; i++) {
        if (temp[i] != 1) return 0;
    }
    return 1;
}

int get_inver(int p[], int n) {
    int count = 0;
    for (int i = 0; i < n-1; i++) {
        for (int j = i+1; j < n; j++) {
            if (p[j] < p[i]) {
                count += 1;
            }
        }
    }
    return count;
}
