---
title: muduo网络库
permalink: "posts/a09c61e3-5c3b-43ba-8578-dbfb7ff69bda/"
date: 2026-12-25 00:04:41
updated: 2026-12-25 00:04:41
description: 
order: 2
categories:
  - muduo
tags:
  - muduo
  - 网络编程
comments: false
---

# 1Endian

```c++

namespace sockets
{
    // h to b e
    // host to big endpoint
    inline uint64_t hostToNetwork64(uint64_t host64)
    {
        return htobe64(host64);
    }

    inline uint32_t hostToNetwork32(uint32_t host32)
    {
        return htobe32(host32);
    }

    inline uint16_t hostToNetwork16(uint16_t host16)
    {
        return htobe16(host16);
    }

    inline uint64_t networkToHost64(uint64_t net64)
    {
        return be64toh(net64);
    }

    inline uint32_t networkToHost32(uint32_t net32)
    {
        return be32toh(net32);
    }

    inline uint16_t networkToHost16(uint16_t net16)
    {
        return be16toh(net16);
    }
}  
```

**主要是 64 32 16整型数据的网络字节序和主机字节序的转换。 **

**命名空间sockets的 6个转换函数。**

