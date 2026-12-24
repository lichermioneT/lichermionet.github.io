# MUDUO

```c++
#include <arpa/inet.h>
#include <stdio.h>

int main(void) 
{
    struct in_addr addr;
    const char *ip_str = "192.168.1.10";

    // 1. p -> n
    if (inet_pton(AF_INET, ip_str, &addr) != 1) {
        return 1;
    }

    // 2. n -> p
    char buf[INET_ADDRSTRLEN];
    if (inet_ntop(AF_INET, &addr, buf, sizeof(buf)) != NULL) {
        printf("还原结果: %s\n", buf);
    }
    return 0;
}
```

