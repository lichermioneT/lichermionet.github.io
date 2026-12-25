---
title: muduo网络库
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

## 总结

**这里需要掌握的接口就是：host to big endpoint = htobe   **

**这里需要掌握的接口就是：big endpoint to host = betoh   **

# 2 InetAddress

**头文件**

```c++
#ifndef MUDUO_NET_INETADDRESS_H
#define MUDUO_NET_INETADDRESS_H

#include "muduo/base/copyable.h"
#include "muduo/base/StringPiece.h"

#include <netinet/in.h>

namespace muduo
{
  namespace net
  {
    namespace sockets
    {
      const struct sockaddr* sockaddr_cast(const struct sockaddr_in6* addr);
    }

    // 这个类只允许：拷贝和赋值。
    // 成员属性只是一个sockaddr_in/sockaddr_in6结构体
    // 整个类主要是：初始化socaddr_in, sockaddr_in6。然后得到AF_INT,IP,PORT信息
    class InetAddress : public muduo::copyable
    {
    public:
      // 1.通过端口就行构造
      explicit InetAddress(uint16_t port = 0, bool loopbackOnly = false, bool ipv6 = false);

      // 2.通过ip+端口进行构造
      InetAddress(StringArg ip, uint16_t port, bool ipv6 = false);

      // 3.直接进行赋值 ipv4
      explicit InetAddress(const struct sockaddr_in& addr)
        : addr_(addr)
      { }

      // 4.直接进行赋值 ipv6
      explicit InetAddress(const struct sockaddr_in6& addr)
        : addr6_(addr)
      { }

      // 返回协议
      sa_family_t family() const { return addr_.sin_family; }

      // 得到ip的字符串
      string toIp() const;

      // 得到ip+port的字符串
      string toIpPort() const;

      // 得到端口信息
      uint16_t port() const;

      // 这里是为了得到 整个ip地址，方便我们bind的时候直接得到。
      const struct sockaddr* getSockAddr() const { return sockets::sockaddr_cast(&addr6_); }

      // 设置ipv6的地址
      void setSockAddrInet6(const struct sockaddr_in6& addr6) { addr6_ = addr6; }

      // ipv4的网络字节序
      uint32_t ipv4NetEndian() const;

      // port的网络字节序
      uint16_t portNetEndian() const { return addr_.sin_port; }

      // 将域名 将域名解析为 IPv4 地址。
      static bool resolve(StringArg hostname, InetAddress* result);

      // 这是关于ipv6的，暂时不管
      void setScopeId(uint32_t scope_id);

    private:
        // 只需要一个ipv4或者ipv6的地址
        // 二选择一
        union
        {
          struct sockaddr_in addr_;  
          struct sockaddr_in6 addr6_;
        };
    };

  }  // namespace net
}  // namespace muduo

#endif  // MUDUO_NET_INETADDRESS_H

```

**源文件**

````c++
#include "muduo/net/InetAddress.h"

#include "muduo/base/Logging.h"
#include "muduo/net/Endian.h"
#include "muduo/net/SocketsOps.h"

#include <netdb.h>
#include <netinet/in.h>

// INADDR_ANY use (type)value casting.
#pragma GCC diagnostic ignored "-Wold-style-cast"
static const in_addr_t kInaddrAny = INADDR_ANY;            // ip地址：0.0.0.0。  监听本机的任意网卡
static const in_addr_t kInaddrLoopback = INADDR_LOOPBACK;  // ip地址：127.0.0.1  不走数据链路层，只走本地环回
#pragma GCC diagnostic error "-Wold-style-cast"

using namespace muduo;
using namespace muduo::net;

// 静态断言：发生在编译链接期间
static_assert(sizeof(InetAddress) == sizeof(struct sockaddr_in6),"InetAddress is same size as sockaddr_in6");  // 静态断言ipv6地址的大小
static_assert(offsetof(sockaddr_in, sin_family) == 0, "sin_family offset 0");       // 静态ipv4断言协议
static_assert(offsetof(sockaddr_in6, sin6_family) == 0, "sin6_family offset 0");    // 静态ipv6断言协议
static_assert(offsetof(sockaddr_in, sin_port) == 2, "sin_port offset 2");           // 静态端口
static_assert(offsetof(sockaddr_in6, sin6_port) == 2, "sin6_port offset 2");        // 静态断言端口

InetAddress::InetAddress(uint16_t portArg, bool loopbackOnly, bool ipv6)
{
  static_assert(offsetof(InetAddress, addr6_) == 0, "addr6_ offset 0");  // 静态断言偏移量
  static_assert(offsetof(InetAddress, addr_) == 0, "addr_ offset 0");    // 静态断言偏移量

  if (ipv6)
  {
    memZero(&addr6_, sizeof addr6_);  // 全部字节置零
    addr6_.sin6_family = AF_INET6;    // 协议ipv6
    in6_addr ip = loopbackOnly ? in6addr_loopback : in6addr_any; // 本地环回还是任意地址
    addr6_.sin6_addr = ip;                                       // ip
    addr6_.sin6_port = sockets::hostToNetwork16(portArg);        // 端口
  }
  else // ipv4
  {
    memZero(&addr_, sizeof addr_); // 全部置零
    addr_.sin_family = AF_INET;    // ipv4协议
    in_addr_t ip = loopbackOnly ? kInaddrLoopback : kInaddrAny;  // 选择本地回环还是任意地址
    addr_.sin_addr.s_addr = sockets::hostToNetwork32(ip);        // ip地址转换成网络字节序
    addr_.sin_port = sockets::hostToNetwork16(portArg);          // port转成网络字节序
  }
}

InetAddress::InetAddress(StringArg ip, uint16_t portArg, bool ipv6)
{
  if (ipv6 || strchr(ip.c_str(), ':'))  // 这是关于ipv6的
  {
    memZero(&addr6_, sizeof addr6_);    // 置零
    sockets::fromIpPort(ip.c_str(), portArg, &addr6_); // inet_pton:将字符串ip转成数字
  }
  else
  {
    memZero(&addr_, sizeof addr_);      // 置零
    sockets::fromIpPort(ip.c_str(), portArg, &addr_); // inet_pton:将字符串ip转成数字
  }
}

string InetAddress::toIpPort() const
{
  char buf[64] = "";  // 定义缓冲区
  sockets::toIpPort(buf, sizeof buf, getSockAddr());  // 得到ip的点分进制和端口 inet_ntop(AF_INT,地址，缓冲区，缓冲区大小)
  return buf;   // 返回给用户
}

string InetAddress::toIp() const
{
  char buf[64] = "";   // 定义缓冲区
  sockets::toIp(buf, sizeof buf, getSockAddr());  // 得到ip的点分十进制
  return buf;  // 返回给用户
}

uint32_t InetAddress::ipv4NetEndian() const
{
  assert(family() == AF_INET);  // 确保ipv4
  return addr_.sin_addr.s_addr; // ipv4的网络字节序
}

uint16_t InetAddress::port() const
{
  return sockets::networkToHost16(portNetEndian());  // port主机字节序
}

// 主要作用是将主机名解析为 IPv4 地址，
// 并将解析结果保存到指定的 InetAddress 对象中。
  /*struct hostent
    {
        char*  h_name;       // 主机的正式名称
        char** h_aliases;    // 主机别名列表
        int    h_addrtype;   // 地址类型
        int    h_length;     // 单个地址的字节长度
        char** h_addr_list;  // IP 地址列表
    };
    #define h_addr h_addr_list[0]
  */

// 每一个线程独立一块空间
// 线程局部存储，每个线程拥有独立的64KB缓冲区
// 用于保存主机名、IP地址等解析结果数据
static __thread char t_resolveBuffer[64 * 1024];
bool InetAddress::resolve(StringArg hostname, InetAddress* out)
{
  assert(out != NULL);
  struct hostent hent;       // 定义结构体
  struct hostent* he = NULL; // 定义指针
  int herrno = 0;            // 定义错误码
  memZero(&hent, sizeof(hent)); // 结构体置零

  // 开始解析
  int ret = gethostbyname_r(hostname.c_str(), &hent, t_resolveBuffer, sizeof t_resolveBuffer, &he, &herrno);

  // 解析成功的条件
  if (ret == 0 && he != NULL)
  {
    assert(he->h_addrtype == AF_INET && he->h_length == sizeof(uint32_t));
    out->addr_.sin_addr = *reinterpret_cast<struct in_addr*>(he->h_addr);
    return true;
  }
  else
  {
    if (ret)
    {
      LOG_SYSERR << "InetAddress::resolve";
    }
    return false;
  }
}
// 主要作用是将主机名解析为 IPv4 地址，并将解析结果保存到指定的 InetAddress 对象中。

// ipv6相关的
void InetAddress::setScopeId(uint32_t scope_id)
{
  if (family() == AF_INET6)
  {
    addr6_.sin6_scope_id = scope_id;
  }
}
````

**ipv4**

```c
// 只存 32 位 IPv4 地址（网络字节序/大端序）
struct in_addr 
{
    in_addr_t s_addr; // uint32_t
};

// 完整的 IPv4 套接字地址
struct sockaddr_in 
{
    sa_family_t    sin_family; // AF_INET
    in_port_t      sin_port;   // 16 位端口号（网络字节序，用 htons）
    struct in_addr sin_addr;   // IPv4 地址
    unsigned char  sin_zero[8]; // 填充字段，保持与 sockaddr 大小一致（通常置 0）
};
```

**ipv6**

````c
// 只存 128 位 IPv6 地址（网络字节序/大端序）
struct in6_addr 
{
    union 
    {
        uint8_t  __u6_addr8[16];
        uint16_t __u6_addr16[8];
        uint32_t __u6_addr32[4];
    } __in6_u; // 实际代码中通常通过宏 s6_addr 访问
};

// 完整的 IPv6 套接字地址
struct sockaddr_in6 
{
    sa_family_t     sin6_family;   // AF_INET6
    in_port_t       sin6_port;     // 16 位端口号（网络字节序，用 htons）
    uint32_t        sin6_flowinfo; // 流标签与流量类别（通常置 0）
    struct in6_addr sin6_addr;     // IPv6 地址
    uint32_t        sin6_scope_id; // 作用域 ID（如链路本地地址对应的网卡索引）
};
````

