#include <stdio.h>
#include <stdarg.h>
/* stdarg.h
typedef char* va_list
#define va_arg(ap, type) (*(type*)((ap += sizeof(type)) - sizeof(type)))
#define va_start(ap, v) (ap = (va_list)&v + sizeof(v))
#define va_end(ap) (ap = (va_list)0
*/

void foo(int x, ...);

int main(void) {
    unsigned int x;
    printf("enter x: ");
    if (scanf("%d", &x) != 1) {
        printf("must enter a positive integer!\n");
        return -1;
    }
    foo(x, x, x, x, x, x, -1);
    return 0;
}

void foo(int x, ...) {
    int i = 0, arg_count = 0;
    va_list parg;
    va_start(parg, x);
    if (x == -1) {
        printf("no arguments in the function call.\n");
        return;
    }
    arg_count += 1;
    while ((i = va_arg(parg, int)) != -1) arg_count += 1;
    va_end(parg);
    printf("function call contains %d arguments.\n", arg_count);
    return;
}
