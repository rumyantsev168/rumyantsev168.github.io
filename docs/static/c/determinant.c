#include <stdio.h>
#include <stdlib.h>

int det(int**, int);

int main(void) {
    int** matrix;
    int n;
    printf("enter n: ");
    if (scanf("%d", &n) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    matrix = malloc(n*sizeof(int*));
    if (!matrix) {
        printf("memory error!\n");
        return -1;
    }
    printf("enter matrix:\n");
    for (int i = 0; i < n; i++) {
        matrix[i] = malloc(n*sizeof(int));
        if (!matrix[i]) {
            printf("memory error!\n");
            return -1;
        }
        for (int j = 0; j < n; j++) {
            if (scanf("%d", &matrix[i][j]) != 1) {
                printf("bad input!\n");
                return -1;
            }
        }
    }
    printf("determinant is %d\n", det(matrix, n));
    return 0;
}

int det(int** matrix, int n) {
    int** minor;
    int mj, sign, d = 0;
    if (n == 1) {
        return matrix[0][0];
    } else if (n == 2) {
        return matrix[0][0]*matrix[1][1] - matrix[1][0]*matrix[0][1];
    }
    minor = malloc((n-1)*sizeof(int*));
    if (!minor) {
        printf("memory error!\n");
        return -1;
    }
    for (int i = 0; i < n-1; i++) {
        minor[i] = malloc((n-1)*sizeof(int));
        if (!minor[i]) {
            printf("memory error!\n");
            return -1;
        }
    }
    for (int col = 0; col < n; col++) {
        for (int i = 1; i < n; i++) {
            mj = 0;
            for (int j = 0; j < n; j++) {
                if (j == col) continue;
                minor[i-1][mj++] = matrix[i][j];
            }
        }
        sign = (col % 2 == 0 ? 1 : -1);
        d += sign * matrix[0][col] * det(minor, n-1);
    }
    for (int i = 0; i < n-1; i++) free(minor[i]);
    free(minor);
    return d;
}
