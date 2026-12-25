---
title: muduo 学习笔记（一）IPv4 地址转换
permalink: "posts/a09c61e3-5c3b-43ba-8578-dbfb7ff69bda/"
date: 2026-12-25 00:04:41
updated: 2026-12-25 00:04:41
description: 用 inet_pton 和 inet_ntop 在点分十进制字符串和二进制 IPv4 地址之间转换。
order: 1
categories:
  - muduo
tags:
  - muduo
  - 网络编程
comments: false
---

## IPv4 地址的两种表示

写服务器地址时，我们通常用 `192.168.1.10` 这样的字符串。调用 socket 接口时，`sockaddr_in` 的 `sin_addr` 字段需要的是按网络字节序存储的 4 字节 IPv4 地址。

- `inet_pton` 把字符串转换为二进制地址，成功时返回 `1`。
- `inet_ntop` 把二进制地址转换为字符串，成功时返回指向输出缓冲区的指针。

## 转换示例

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

运行后会输出 `还原结果: 192.168.1.10`。

这里用 `INET_ADDRSTRLEN` 指定缓冲区大小。最长的 IPv4 字符串 `255.255.255.255` 占 15 个字符，加上末尾的 `\0`，一共需要 16 字节。

## 通用地址

**sockaddr**

```c++
struct sockaddr
{
    sa_family_t sa_family; // 地址族
    char sa_data[14];      // 地址数据
};
```

**sockaddr_in**

```c++
struct sockaddr_in
{
    sa_family_t sin_family; // IPv4 地址族
    in_port_t sin_port;     // 端口号
    struct in_addr sin_addr;// IPv4 地址
    unsigned char sin_zero[8];
};

struct in_addr 
{
    in_addr_t s_addr; // 32 位 IPv4 地址（网络字节序）
};
```

**sockaddr_in6**

```c++
struct sockaddr_in6
{
    sa_family_t sin6_family;   // IPv6 地址族
    in_port_t sin6_port;       // 端口号
    uint32_t sin6_flowinfo;    // 流信息
    struct in6_addr sin6_addr; // IPv6 地址
    uint32_t sin6_scope_id;    // 作用域 ID
};
```

![image-20261225095540814](../picture/image-20261225095540814.png)



