#include <stdio.h>
#include <stdlib.h>

int rowxcol(int[], int[], int);

int main(void) {
    int** matrix1; int m1, n1;
    int** matrix2; int m2, n2;
    int* row; int* col;
    printf("enter size of the 1st matrix (as <rows> <cols>): ");
    if (scanf("%d %d", &m1, &n1) != 2) {
        printf("must enter two integers!\n");
        return -1;
    }
    matrix1 = malloc(m1*sizeof(int*));
    if (!matrix1) {
        printf("memory error!\n");
        return -1;
    }
    printf("enter 1st matrix:\n");
    for (int i = 0; i < m1; i++) {
        matrix1[i] = malloc(n1*sizeof(int));
        if (!matrix1[i]) {
            printf("memory error!\n");
            return -1;
        }
        for (int j = 0; j < n1; j++) {
            if (scanf("%d", &matrix1[i][j]) != 1) {
                printf("bad input!\n");
                return -1;
            }
        }
    }
    printf("enter size of the 2nd matrix (as <rows> <cols>): ");
    if (scanf("%d %d", &m2, &n2) != 2) {
        printf("must enter two integers!\n");
        return -1;
    }
    if (n1 != m2) {
        printf("bad size! can't multiply matrices with sizes %dx%d and %dx%d\n", m1, n1, m2, n2);
        return -1;
    }
    matrix2 = malloc(m2*sizeof(int*));
    if (!matrix2) {
        printf("memory error!\n");
        return -1;
    }
    printf("enter 2nd matrix:\n");
    for (int i = 0; i < m2; i++) {
        matrix2[i] = malloc(n2*sizeof(int));
        if (!matrix2[i]) {
            printf("memory error!\n");
            return -1;
        }
        for (int j = 0; j < n2; j++) {
            if (scanf("%d", &matrix2[i][j]) != 1) {
                printf("bad input!\n");
                return -1;
            }
        }
    }
    printf("result matrix:\n");
    for (int i = 0; i < m1; i++) {
        for (int j = 0; j < n2; j++) {
            row = matrix1[i];
            col = malloc(m2*sizeof(int));
            if (!col) {
                printf("memory error!\n");
                return -1;
            }
            for (int ii = 0; ii < m2; ii++) {
                col[ii] = matrix2[ii][j];
            }
            printf("%d\t", rowxcol(row, col, m2));
        }
        printf("\n");
    }
    return 0;
}

int rowxcol(int row[], int col[], int n) {
    int res = 0;
    for (int i = 0; i < n; i++) {
        res += row[i]*col[i];
    }
    return res;
}
