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



# 3socketops

```c++
namespace muduo
{
    namespace net
    {
        namespace sockets
        {
            // 创建一个网络文件描述符: 属性已经设置好了，明确是TCP协议
            // 这是监听的文件描述符

        // 1.创建
            int createNonblockingOrDie(sa_family_t family);
            
        // 2.服务端
            // 这是客户端进行链接！！！
            int  connect(int sockfd, const struct sockaddr* addr);
        
        // 2.服务端
            // 将网络通信的文件描述符和套接字地址bind
            void bindOrDie(int sockfd, const struct sockaddr* addr);

        // 2.服务端
            // 开始监听：全连接队列的长度是5
            void listenOrDie(int sockfd);

        // 2.服务端
            // 接收新的链接到来，并且设置新链接的文件描述符属性
            int  accept(int sockfd, struct sockaddr_in6* addr);
            
        // 3.数据传输
            // read/write数据 
            ssize_t read(int sockfd, void *buf, size_t count);
            ssize_t readv(int sockfd, const struct iovec *iov, int iovcnt);
            ssize_t write(int sockfd, const void *buf, size_t count);
            
        // 4.连接关闭
            // 关闭网络文件描述符
            void close(int sockfd);
        // 4.连接关闭
            // TCP全双工：这里关闭一方的写功能
            void shutdownWrite(int sockfd);

        // 5.地址转换
            // 127.0.0.1:8080
            void toIpPort(char* buf, size_t size,const struct sockaddr* addr);

        // 5.地址转换
            // 127.0.0.1
            void toIp(char* buf, size_t size,const struct sockaddr* addr);
        // 5.地址转换
            // ip和port赋值给addr
            void fromIpPort(const char* ip, uint16_t port, struct sockaddr_in* addr);

        // 5.地址转换
            // ip和port赋值给addr6
            void fromIpPort(const char* ip, uint16_t port,struct sockaddr_in6* addr);

   
        // 6.五个地址转换函数
            // ipv4: const struct sockaddr_in* 转换为通用的 const struct sockaddr*
            const struct sockaddr* sockaddr_cast(const struct sockaddr_in* addr);

            // ipv6: const struct sockaddr_in6* 转换为通用的 const struct sockaddr*
            const struct sockaddr* sockaddr_cast(const struct sockaddr_in6* addr);

            // ipv6: 非const struct sockaddr_in6* 转换为通用的 非const struct sockaddr*
            struct sockaddr* sockaddr_cast(struct sockaddr_in6* addr);
            
            // 通用地址转成ipv4
            const struct sockaddr_in* sockaddr_in_cast(const struct sockaddr* addr);

            // 通用地址转成ipv6
            const struct sockaddr_in6* sockaddr_in6_cast(const struct sockaddr* addr);

        // 7.状态查询
            // 清除错误码
            int getSocketError(int sockfd);

        // 7.状态查询
            // 本地的套接字地址
            struct sockaddr_in6 getLocalAddr(int sockfd);
        
        // 7.状态查询
            // 对方的套接字地址
            struct sockaddr_in6 getPeerAddr(int sockfd);
        
        // 7.状态查询
            // 本地和对方的套接字地址的 ip和port和本地的是否一样的 // error
            // 判断是否自连接
            bool isSelfConnect(int sockfd);

        }  // namespace sockets
    }  // namespace net
}  // namespace muduo
```

```c++
namespace
{
  typedef struct sockaddr SA;
  // using SA = strcut sockaddr;

  // 没有定义这两个宏，
  // 就需要fcntl函数进行控制网络文件描述符的属性
  #if VALGRIND || defined (NO_ACCEPT4)
    void setNonBlockAndCloseOnExec(int sockfd)
    {
      // non-block
      // 设置非阻塞
      int flags = ::fcntl(sockfd, F_GETFL, 0); // 1.获取文件描述符的标志位
      flags |= O_NONBLOCK;                     // 2.追加非阻塞
      int ret = ::fcntl(sockfd, F_SETFL, flags); // 3.写回新标志
      // FIXME check

      // close-on-exec
      // 设置执行时关闭
      flags = ::fcntl(sockfd, F_GETFD, 0);  // 1.读取当前的文件描述符标志
      flags |= FD_CLOEXEC;                  // 2.追加 close-on-exec 标志:有什么用：当当前进程调用 exec* 系列函数替换成新程序时，内核会自动关闭这个 sockfd，防止子进程意外继承父进程的网络连接或占着端口/fd 不放。
      ret = ::fcntl(sockfd, F_SETFD, flags);  // 3.写回新标志
      // FIXME check

      (void)ret;
    }
  #endif

}  // namespace

// 将const ipv6转换为通用的地址
// IPV6只读
const struct sockaddr* sockets::sockaddr_cast(const struct sockaddr_in6* addr)
{
  // 1.const struct sockaddr_in6* addr---const void*
  // 2.const void*---onst struct sockaddr*
  // 3.将const struct sockaddr_in6* addr 转换为通用的 const struct sockaddr*
  return static_cast<const struct sockaddr*>(implicit_cast<const void*>(addr));  // const void*---const struct sockaddr*
}

// 将非const ipv6转换为通用的地址
// ipv6的接口，有些接口将客户端的ip和port写到用户空间，需要提供一个非const版本
// IPV6可以读可写
struct sockaddr* sockets::sockaddr_cast(struct sockaddr_in6* addr)
{
  // 1.struct sockaddr_in6* addr---void*
  // 2.void*---struct sockaddr* 
  // 3.将struct sockaddr_in6* addr 转换为通用的 struct sockaddr*
  return static_cast<struct sockaddr*>(implicit_cast<void*>(addr)); 
}

// 将const ipv4转换为通用的地址
// IPV4只读
const struct sockaddr* sockets::sockaddr_cast(const struct sockaddr_in* addr)
{
  // 1.const struct sockaddr_in* addr---const void*
  // 2.const void*---const struct sockaddr*
  // 3.将const struct sockaddr_in* addr 转换为通用的 const struct sockaddr* 
  return static_cast<const struct sockaddr*>(implicit_cast<const void*>(addr));
}

// 将通用地址转换为ipv4
const struct sockaddr_in* sockets::sockaddr_in_cast(const struct sockaddr*)
{
  // 1.const struct sockaddr*---const void*
  // 2.const void*---const struct sockaddr_in* 
  // 将const struct sockaddr* 还原 const struct sockaddr_in*
  return static_cast<const struct sockaddr_in*>(implicit_cast<const void*>(addr));
}

// 将通用地址转换为ipv6
const struct sockaddr_in6* sockets::sockaddr_in6_cast(const struct sockaddr* addr)
{
  // 1.const struct sockaddr* addr--const void*
  // 2.const void*---const struct sockaddr_in6* 
  //  // 将const struct sockaddr* 还原 const struct sockaddr_in6*
  return static_cast<const struct sockaddr_in6*>(implicit_cast<const void*>(addr));
}

// 1.创建网络文件描述符
// 2.网络文件描述符的属性已经设置好了
// 3.明确是TCP协议
int sockets::createNonblockingOrDie(sa_family_t family) // 文件描述符创建失败直接退出
{
#if VALGRIND
  int sockfd = ::socket(family, SOCK_STREAM, IPPROTO_TCP);
  if (sockfd < 0)
  {
    LOG_SYSFATAL << "sockets::createNonblockingOrDie";
  }

  // 非阻塞和SOCK_CKOEXEC
  setNonBlockAndCloseOnExec(sockfd);

#else
  // 创建网络文件描述符：直接设置好流是协议，非阻塞，防止子进程占着，明确是TCP协议
  // socket创建网络文件描述符，可以直接在第二个参数设置网络文件描述符的属性，第三个参数明确设置为TCP协议
  // SOCK_CLOEXEC 的全称是 Socket Close On Exec，表示当进程成功执行 exec 系列函数时，自动关闭该文件描述符。
  // 三个宏：SOCK_STREAM, SOCK_NONBLOCK,SOCK_CLOEXEC
  int sockfd = ::socket(family, SOCK_STREAM | SOCK_NONBLOCK | SOCK_CLOEXEC, IPPROTO_TCP);
  if (sockfd < 0)
  {
    LOG_SYSFATAL << "sockets::createNonblockingOrDie";
  }
#endif
  return sockfd;
}

// bind:将网络文件描述符和网络地址进行bind
void sockets::bindOrDie(int sockfd, const struct sockaddr* addr) // socket和add绑定失败直接退出
{
    // 统一使用 IPv6 地址结构体的大小，兼容 IPv4 和 IPv6
    // 1. sockaddr_in  为 16 字节
    // 2. sockaddr_in6 为 28 字节
    // 3. InetAddress 使用联合体，拥有足够的存储空间
    // 4. Linux IPv4 bind 检查地址长度是否小于 16 字节
    // 5. 内核根据套接字协议族选择对应的绑定逻辑
  int ret = ::bind(sockfd, addr, static_cast<socklen_t>(sizeof(struct sockaddr_in6)));
  if (ret < 0)
  {
    LOG_SYSFATAL << "sockets::bindOrDie";
  }
}

// 网络文件描述符开始监听：全连接数量为5
void sockets::listenOrDie(int sockfd) // 不能监听直接退出
{
  int ret = ::listen(sockfd, SOMAXCONN); // 开始监听 SONAXCONN 5
  if (ret < 0)
  {
    LOG_SYSFATAL << "sockets::listenOrDie";
  }
}

// 接收新的链接到来
// 这行代码是在服务端接收一个新的客户端连接（connfd），
// 并在创建该连接套接字时原子地加上“非阻塞”和“执行时关闭”标志。
int sockets::accept(int sockfd, struct sockaddr_in6* addr)
{
  // 新链接的属性，
  socklen_t addrlen = static_cast<socklen_t>(sizeof *addr);
#if VALGRIND || defined (NO_ACCEPT4)
  int connfd = ::accept(sockfd, sockaddr_cast(addr), &addrlen);
  setNonBlockAndCloseOnExec(connfd);
#else
  // 得到新链接，同时设置文件描述符的属性
  int connfd = ::accept4(sockfd, sockaddr_cast(addr), &addrlen, SOCK_NONBLOCK | SOCK_CLOEXEC);
#endif
  if (connfd < 0)
  {
    int savedErrno = errno;
    LOG_SYSERR << "Socket::accept";
    switch (savedErrno)
    {
      case EAGAIN:
      case ECONNABORTED:
      case EINTR:
      case EPROTO: // ???
      case EPERM:
      case EMFILE: // per-process lmit of open file desctiptor ???
        // expected errors
        errno = savedErrno; // 保存错误码
        break;
      case EBADF:
      case EFAULT:
      case EINVAL:
      case ENFILE:
      case ENOBUFS:
      case ENOMEM:
      case ENOTSOCK:
      case EOPNOTSUPP:
        // unexpected errors
        LOG_FATAL << "unexpected error of ::accept " << savedErrno;
        break;
      default:
        LOG_FATAL << "unknown error of ::accept " << savedErrno;
        break;
    }
  }

  return connfd;
}

// 开始进行链接
int sockets::connect(int sockfd, const struct sockaddr* addr)
{
  return ::connect(sockfd, addr, static_cast<socklen_t>(sizeof(struct sockaddr_in6)));
}


// read
ssize_t sockets::read(int sockfd, void *buf, size_t count)
{
  return ::read(sockfd, buf, count);
}

// readv 分散读取
// struct iovec
// {
//     void*  iov_base; // 缓冲区起始地址
//     size_t iov_len;  // 缓冲区长度
// };
ssize_t sockets::readv(int sockfd, const struct iovec *iov, int iovcnt)
{
  return ::readv(sockfd, iov, iovcnt);
}

// write
ssize_t sockets::write(int sockfd, const void *buf, size_t count)
{
  return ::write(sockfd, buf, count);
}

// 关闭 文件描述符
void sockets::close(int sockfd)
{
  if (::close(sockfd) < 0)
  {
    LOG_SYSERR << "sockets::close";
  }
}

// 关闭写方向，但是任然保留读数据的功能。
// TCP是全双工的：可读可写
void sockets::shutdownWrite(int sockfd)
{
  if (::shutdown(sockfd, SHUT_WR) < 0)
  {
    LOG_SYSERR << "sockets::shutdownWrite";
  }
}

// 取出ip和port
// [127.0.0.1]:8080
void sockets::toIpPort(char* buf, size_t size, const struct sockaddr* addr)
{
  // ipv6
  if (addr->sa_family == AF_INET6)
  {
    buf[0] = '[';
    toIp(buf+1, size-1, addr);
    size_t end = ::strlen(buf);
    const struct sockaddr_in6* addr6 = sockaddr_in6_cast(addr);
    uint16_t port = sockets::networkToHost16(addr6->sin6_port);
    assert(size > end);
    snprintf(buf+end, size-end, "]:%u", port);
    return;
  }

  // ipv4
  toIp(buf, size, addr);
  size_t end = ::strlen(buf);
  const struct sockaddr_in* addr4 = sockaddr_in_cast(addr);
  uint16_t port = sockets::networkToHost16(addr4->sin_port);
  assert(size > end);
  snprintf(buf+end, size-end, ":%u", port); // 格式化
}

// 取出ip
// 127.0.0.1
void sockets::toIp(char* buf, size_t size, const struct sockaddr* addr)
{
  if (addr->sa_family == AF_INET)
  {
    assert(size >= INET_ADDRSTRLEN);
    const struct sockaddr_in* addr4 = sockaddr_in_cast(addr);
    ::inet_ntop(AF_INET, &addr4->sin_addr, buf, static_cast<socklen_t>(size));
  }
  else if (addr->sa_family == AF_INET6)
  {
    assert(size >= INET6_ADDRSTRLEN);
    const struct sockaddr_in6* addr6 = sockaddr_in6_cast(addr);
    ::inet_ntop(AF_INET6, &addr6->sin6_addr, buf, static_cast<socklen_t>(size));
  }
}

// 赋值addr
// 将ip，port赋值给addr
void sockets::fromIpPort(const char* ip, uint16_t port, struct sockaddr_in* addr)
{
  addr->sin_family = AF_INET;
  addr->sin_port = hostToNetwork16(port);
  if (::inet_pton(AF_INET, ip, &addr->sin_addr) <= 0)
  {
    LOG_SYSERR << "sockets::fromIpPort";
  }
}

// 赋值addr_
// 将ip,port赋值给addr
void sockets::fromIpPort(const char* ip, uint16_t port, struct sockaddr_in6* addr)
{
  addr->sin6_family = AF_INET6;
  addr->sin6_port = hostToNetwork16(port);
  if (::inet_pton(AF_INET6, ip, &addr->sin6_addr) <= 0)
  {
    LOG_SYSERR << "sockets::fromIpPort";
  }
}

// 非阻塞 connect 之后，epoll 通知 socket 可写，是否代表连接成功？
// 一句话概括：这段代码的作用是读取并清空（消费掉）socket 上挂起的异步/底层错误码，
// 调用失败时退化返回当前的 errno。
int sockets::getSocketError(int sockfd)
{
  int optval = 0;
  socklen_t optlen = static_cast<socklen_t>(sizeof optval);

  if (::getsockopt(sockfd, SOL_SOCKET, SO_ERROR, &optval, &optlen) < 0)
  {
    return errno;
  }
  else
  {
    return optval;
  }
}

// 1.客户端不会显示的bind,如果想看自己的系统分配的端口信息
// 获取自己的ip和端口信息
struct sockaddr_in6 sockets::getLocalAddr(int sockfd)
{
  struct sockaddr_in6 localaddr;
  memZero(&localaddr, sizeof localaddr);
  socklen_t addrlen = static_cast<socklen_t>(sizeof localaddr);
  if (::getsockname(sockfd, sockaddr_cast(&localaddr), &addrlen) < 0)
  {
    LOG_SYSERR << "sockets::getLocalAddr";
  }
  return localaddr;
}

// 获取对方的ip和端口
struct sockaddr_in6 sockets::getPeerAddr(int sockfd)
{
  struct sockaddr_in6 peeraddr;
  memZero(&peeraddr, sizeof peeraddr);
  socklen_t addrlen = static_cast<socklen_t>(sizeof peeraddr);
  if (::getpeername(sockfd, sockaddr_cast(&peeraddr), &addrlen) < 0)
  {
    LOG_SYSERR << "sockets::getPeerAddr";
  }
  return peeraddr;
}

// 判断是否自连接
bool sockets::isSelfConnect(int sockfd)
{
  // 本地地址
  struct sockaddr_in6 localaddr = getLocalAddr(sockfd);

  // 对端地址
  struct sockaddr_in6 peeraddr = getPeerAddr(sockfd);

  // ipv4
  // 判断两端的地址是否相同
  if (localaddr.sin6_family == AF_INET) // ipv4
  {
    const struct sockaddr_in* laddr4 = reinterpret_cast<struct sockaddr_in*>(&localaddr);
    const struct sockaddr_in* raddr4 = reinterpret_cast<struct sockaddr_in*>(&peeraddr);
    return laddr4->sin_port == raddr4->sin_port
        && laddr4->sin_addr.s_addr == raddr4->sin_addr.s_addr;
  }
  else if (localaddr.sin6_family == AF_INET6) // ipv6
  {
    return localaddr.sin6_port == peeraddr.sin6_port
        && memcmp(&localaddr.sin6_addr, &peeraddr.sin6_addr, sizeof localaddr.sin6_addr) == 0;
  }
  else
  {
    return false;
  }
}
```

# 4socket

```c++
// Copyright 2010, Shuo Chen.  All rights reserved.
// http://code.google.com/p/muduo/
//
// Use of this source code is governed by a BSD-style license
// that can be found in the License file.

// Author: Shuo Chen (chenshuo at chenshuo dot com)
//
// This is an internal header file, you should not include this.

#ifndef MUDUO_NET_SOCKET_H
#define MUDUO_NET_SOCKET_H

#include "muduo/base/noncopyable.h"

struct tcp_info;

namespace muduo
{
  namespace net
  {
    class InetAddress;
    // 这个对象不能够进行拷贝和赋值。因为有文件描述符。
    class Socket : noncopyable
    {
    public:
      // 1.静止隐士类型转换
      explicit Socket(int sockfd)
        : sockfd_(sockfd)
      { }

      ~Socket();
      // 返回文件描述符
      int fd() const { return sockfd_; }

      // 看看能不能得到文件描述符的对应TCP的信息
      bool getTcpInfo(struct tcp_info*) const;

      // 把信息信息格式化到buf里面
      bool getTcpInfoString(char* buf, int len) const;

      // sockfd_和 addr_进行绑定
      void bindAddress(const InetAddress& localaddr);

      // sockfd_进行监听
      void listen();

      // 接收新的链接
      int accept(InetAddress* peeraddr);

      // 应该是关闭文件描述
      void shutdownWrite();

      // 功能函数设置TCP的功能
      // setsockopt函数的封装
      void setTcpNoDelay(bool on);

      void setReuseAddr(bool on);

      void setReusePort(bool on);

      void setKeepAlive(bool on);

    private:
      const int sockfd_;  // 文件描述符
    };

  }  // namespace net
}  // namespace muduo

#endif  // MUDUO_NET_SOCKET_H

/*
  主要是创建文件描述符那一套，然后就是功能函数设置一些功能
  这里面复用了SocketsOps里面的一些接口
*/

/*
struct tcp_info
{
    uint8_t tcpi_state;          // TCP连接状态
    uint8_t tcpi_ca_state;       // 拥塞控制状态
    uint8_t tcpi_retransmits;    // 当前连续超时重传计数
    uint8_t tcpi_probes;         // 未得到响应的探测次数
    uint8_t tcpi_backoff;        // 重传退避指数
    uint8_t tcpi_options;        // TCP选项

    uint8_t tcpi_snd_wscale : 4; // 发送窗口缩放因子
    uint8_t tcpi_rcv_wscale : 4; // 接收窗口缩放因子

    uint32_t tcpi_rto;           // 重传超时时间
    uint32_t tcpi_ato;           // 延迟确认定时参数

    uint32_t tcpi_snd_mss;       // 发送MSS
    uint32_t tcpi_rcv_mss;       // 接收MSS

    uint32_t tcpi_unacked;       // 尚未确认的数据段数
    uint32_t tcpi_sacked;        // SACK已确认的数据段数
    uint32_t tcpi_lost;          // 当前判定丢失的数据段数
    uint32_t tcpi_retrans;       // 当前在途重传数据段数
    uint32_t tcpi_fackets;       // FACK相关字段（历史字段）

    uint32_t tcpi_last_data_sent; // 距离上次发送数据的时间
    uint32_t tcpi_last_ack_sent;  // 历史字段
    uint32_t tcpi_last_data_recv; // 距离上次接收数据的时间
    uint32_t tcpi_last_ack_recv;  // 距离上次收到ACK的时间

    uint32_t tcpi_pmtu;          // 路径MTU
    uint32_t tcpi_rcv_ssthresh;  // 接收窗口相关阈值
    uint32_t tcpi_rtt;           // 平滑往返时间
    uint32_t tcpi_rttvar;        // RTT变化估计值

    uint32_t tcpi_snd_ssthresh;  // 慢启动阈值
    uint32_t tcpi_snd_cwnd;      // 发送拥塞窗口
    uint32_t tcpi_advmss;        // 通告MSS
    uint32_t tcpi_reordering;    // 乱序相关阈值

    uint32_t tcpi_rcv_rtt;       // 接收端RTT估计
    uint32_t tcpi_rcv_space;     // 接收缓冲区调节相关指标

    uint32_t tcpi_total_retrans; // 累计重传数据段数
};
*/
```

```c++
// Copyright 2010, Shuo Chen.  All rights reserved.
// http://code.google.com/p/muduo/
//
// Use of this source code is governed by a BSD-style license
// that can be found in the License file.

// Author: Shuo Chen (chenshuo at chenshuo dot com)

#include "muduo/net/Socket.h"

#include "muduo/base/Logging.h"
#include "muduo/net/InetAddress.h"
#include "muduo/net/SocketsOps.h"

#include <netinet/in.h>
#include <netinet/tcp.h>
#include <stdio.h>  // snprintf

using namespace muduo;
using namespace muduo::net;

// 关闭文件描述符
Socket::~Socket()
{
  sockets::close(sockfd_);
}

// 功能函数看看能不能获取tcpinfo的信息
bool Socket::getTcpInfo(struct tcp_info* tcpi) const
{
  socklen_t len = sizeof(*tcpi);
  memZero(tcpi, len);
  return ::getsockopt(sockfd_, SOL_TCP, TCP_INFO, tcpi, &len) == 0;
}

// 
bool Socket::getTcpInfoString(char* buf, int len) const
{
  // tcpi传出参数
  struct tcp_info tcpi;
  bool ok = getTcpInfo(&tcpi);

  // tcpi的信息格式化到缓冲区里面去
  if (ok)
  {
    snprintf(buf, len, "unrecovered=%u "
             "rto=%u ato=%u snd_mss=%u rcv_mss=%u "
             "lost=%u retrans=%u rtt=%u rttvar=%u "
             "sshthresh=%u cwnd=%u total_retrans=%u",
             tcpi.tcpi_retransmits,  // Number of unrecovered [RTO] timeouts
             tcpi.tcpi_rto,          // Retransmit timeout in usec
             tcpi.tcpi_ato,          // Predicted tick of soft clock in usec
             tcpi.tcpi_snd_mss,
             tcpi.tcpi_rcv_mss,
             tcpi.tcpi_lost,         // Lost packets
             tcpi.tcpi_retrans,      // Retransmitted packets out
             tcpi.tcpi_rtt,          // Smoothed round trip time in usec
             tcpi.tcpi_rttvar,       // Medium deviation
             tcpi.tcpi_snd_ssthresh,
             tcpi.tcpi_snd_cwnd,
             tcpi.tcpi_total_retrans);  // Total retransmits for entire connection
  }
  return ok;
}

// 将网络文件描述符和套接字地址进行bind
void Socket::bindAddress(const InetAddress& addr)
{
  sockets::bindOrDie(sockfd_, addr.getSockAddr());
}

// 让网络文件描述符进行监听 
void Socket::listen()
{
  sockets::listenOrDie(sockfd_);
}

// 获取新链接
int Socket::accept(InetAddress* peeraddr)
{
  struct sockaddr_in6 addr;
  memZero(&addr, sizeof addr);
  int connfd = sockets::accept(sockfd_, &addr);
  if (connfd >= 0)
  {
    peeraddr->setSockAddrInet6(addr);
  }
  return connfd;
}

// TCP是全双工的：可读可写
// 关闭写，继续可以读
void Socket::shutdownWrite()
{
  sockets::shutdownWrite(sockfd_);
}

// 功能函数
void Socket::setTcpNoDelay(bool on)
{
  int optval = on ? 1 : 0;
  ::setsockopt(sockfd_, IPPROTO_TCP, TCP_NODELAY, &optval, static_cast<socklen_t>(sizeof optval));
  // FIXME CHECK
}

// 设置端口复用
void Socket::setReuseAddr(bool on)
{
  int optval = on ? 1 : 0;
  ::setsockopt(sockfd_, SOL_SOCKET, SO_REUSEADDR, &optval, static_cast<socklen_t>(sizeof optval));
  // FIXME CHECK
}

void Socket::setReusePort(bool on)
{
#ifdef SO_REUSEPORT
  int optval = on ? 1 : 0;
  int ret = ::setsockopt(sockfd_, SOL_SOCKET, SO_REUSEPORT,
                         &optval, static_cast<socklen_t>(sizeof optval));
  if (ret < 0 && on)
  {
    LOG_SYSERR << "SO_REUSEPORT failed.";
  }
#else
  if (on)
  {
    LOG_ERROR << "SO_REUSEPORT is not supported.";
  }
#endif
}

// 功能函数
void Socket::setKeepAlive(bool on)
{
  int optval = on ? 1 : 0;
  ::setsockopt(sockfd_, SOL_SOCKET, SO_KEEPALIVE, &optval, static_cast<socklen_t>(sizeof optval));
  // FIXME CHECK
}
```

