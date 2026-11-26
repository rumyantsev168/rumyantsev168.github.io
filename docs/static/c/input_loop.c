#include <stdio.h>

int input_loop();

int main(void) {
    int x = input_loop();
    printf("x = %d\n", x);
}

int input_loop() {
    int res, t;
    printf("enter x: ");
    while (scanf("%d", &res) != 1) {
        printf("x must be an integer! enter x: ");
        while ((t = getchar()) != '\n' && t != EOF);
    }
    return res;
}
