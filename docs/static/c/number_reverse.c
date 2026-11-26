#include <stdio.h>

int main(void) {
    int x, y = 0;
    printf("enter x: ");
    if (scanf("%d", &x) != 1) {
        printf("must enter an integer!\n");
        return -1;
    }
    while (x > 0) {
        y = 10*y + x%10;
        x /= 10;
    }
    printf("%d\n", y);
    return 0;
}
