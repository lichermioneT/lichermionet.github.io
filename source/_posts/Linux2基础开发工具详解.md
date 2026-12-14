---
title: Linux基础开发工具详解：包管理、Vim、GCC、GDB、Make与Git
date: 2026-08-20 13:20:00
categories:
  - Linux
tags:
  - Linux
  - Vim
  - GCC
  - GDB
  - Makefile
  - Git
  - yum
order: 3
permalink: "2026/08/20/Linux基础开发工具详解/"
---

# 1.Linux 软件包管理器

**yum Yellowdog Updater, Modified Yum Updates Manager**

**1. 安装软件之前先下载软件包。必须联网。**
**2. 软件包不再本地，那么软件包在哪里呢？ 只能在别人电脑，远端服务器上，云服务器。**
**3. 电脑怎么知道，我要下的软件在那一台服务器上面呢。**
	**电脑：搜索，官网。**
	**手机：应用商店(手机上的app，仅此而已)。**
	**linux: yum配置文件**

![image-20261213185523783](../picture/image-20261213185523783.png)

**4. 谁提供的软件包，谁放在服务器上呢？**
	**企业，个人，组织**
	**提供好了，放在那里呢？**
		**1.电脑：官网**
		**2.手机：手机应用商店提供方的服务器。买手机，买软件服务。**

**Linux 的软件**

**1.  要不要有人提供对应的软件？需要的**
**2.  谁提供的？放在那里呢？       开源的，租用服务器，放在服务器上面。**
**3.  linux客户端如何得知？         如何安装？**
	 **不同的社区，在自己的linux中，内置服务器和应用对应的下载链接。yum就等同于手机上的应用商店。**

**linux软件生态的本地化**
**提供一套国内的下载链接配置文件：yum源 配置文件。- 国内的服务器。**

![image-20261213191034574](../picture/image-20261213191034574.png)

**yum是什么，软件商店。**

**下载之后，一定要安装，安装的本质其实就是拷贝，拷贝到特定的目录，目录是有权限的。**

**sudo yum install sl**
**sudo yum install sl -y**

**我怎么知道我要安装哪些软件呢？ 我不知道！！ 需要时间的积累。需要什么软件。**
**需要一些功能去查找对应的软件。**
**yum list:远端服务器可以下载的软件。**

**yum list | grep sl**
**yum search sl**

**yum remove file**

**yum remove -y  file**

**yum list | grep lrzsz**

​	**rz：windows到linux**
​	**sz ：linux到windows**

**yum的扩展**
**yum源:登场。**

**配置文件  /etc/yum.repos.d**

![image-20261213192741288](../picture/image-20261213192741288.png)

**非官方的软件集合**
**非官方的源集合**
**yum install -y epel-release  非官方的**

**yum安装软件A,不仅仅是A，还有A的配置文件。**
**软件和软件之间是有耦合关系的，**
**yum会自动解决软件耦合的关系。**

# 2.vim

**IDE集成开发工具 visual stdudio**
**vim是一个编辑器, 功能强大，多模式的编辑器。**

**vim使用技巧**
**1.命令模式:打开vim，默认就是命令模式。**
  **:wq 保存退出**
  **i 插入模式** 

**2.插入模式**
  **记事本模式**

**3.底行模式**
  **shift + : 进入底行模式，指令模式**  

**无脑ESC退回命令模式。**
**配置YUM源的文件**
**/etc/yum.repos.d/**

### 总结

```
权限
文件的删除并不是和文件的权限先关。而是能够有权限在目录进行写。
粘滞位：很多用户想在一个公共目录下进行工作。
目录设置粘滞位。
权限：rwxrwxrwt

yum的配置
yum install -y 
yum remove -y 
yum list 
yum应用商店，里面配置了下载软件的源(就是网站).
yum的配置文件
/etc/yum.repos.d/

不同的社区维护不同的软件。
软件放在服务器上面的。

linux软件生态本土化。yum源。

安装的本质就是拷贝。

报错就去解决！

我怎么知道下载哪些软件呢？你需要成长！！
yum会自动解决软件之间的耦合关系。
```

**vim是一个编辑器**

![image-20261213200238452](../picture/image-20261213200238452.png)**1.命令模式: (打开vim默认就是)**
  **a:append(光标后退一个字符)**

  **A:append  行尾巴插入**

  **i:insert(插入模式)**
  **o:open a new line(换行直接一行后面)**
  **O:open a new line(换行直接一行前面)**
  **r:replace 替换一次，替换一个字符**
  **R:replace 一直替换**
  **dd:delete line 剪切整行**
  **yy:Yank line (猛拉，拖拽) 复制**
  **p:put 放置，粘贴**
  **u:undo 撤销  
  ctrl + r : redo 反撤销**

  **v:visual mode(可视模式)   字符选中** 
  **ctrl + v:    按照行选中**

  **x:eXterminate(消灭、删除) x一个一个字符进行删除  往前面  按一下删除一个**

  **X:eXterminate(消灭、删除) X一个一个字符进行删除  往前后 按一下删除一下**

**2.定位：**
  **shift + $:定位行末尾**
  **shift + ^:定位行首**
  **gg  第一行:**
  **shift + g:G  最后一行**
  **num shift + g :跳转到num行**
  **:64  定位64行**
  **50gg : 跳转到50行**

**光标移动**
  **h:左**
  **j:jump**
  **k:king**
  **l:右**

  **文本操作**
  **yy:复制**
  **nyy:复制n行**

  **p:粘贴**
  **np:粘贴n行**

  **dd:剪切**
  **ndd:剪切n行**

  **u:撤销**
  **ctrl + r:反撤销**

  **v:选中单个字符**
  **ctrl + v:选中行**

  **shift + ~ :大小写切换** 
  **shift + r :替换模式**
  **r替换一次**
  **nr:替换n次**

  **x:向后删除删除光标所在位置**
  **X:向前删除** 

  **nx:向后删除删除光标所在位置**
  **nX:向前删除** 

  **wb**
  **cw** 
  **qall** 
  **wqall**
 **u:撤销**
 **ctrl + r:反撤销** 

**2.插入模式**
  **就是windows的记事本**
  **命令进入插入模式**
  **a**
  **i**
  **o**
  **xlichermionex**

**3.底行模式**
 	**ESC shift + : 进入底行模式** 
 	**:wq 保存退出**
	  **:wqall**

​	 **:set nu**
  	**:set nonu**

  **:vs 分屏**
  **光标的意义定位。**
  **ctrl W W :切换光标**

**总结**

![image-20261213200652557](../picture/image-20261213200652557.png)

**配置信任用户**
**文件路径**
**/etc/sudoers**

**vim学习永无止境**

# 3.Linux编译器

**1.四个步骤**
**预处理**
**编译**
**汇编**
**链接**

**1   预处理：头文件展开，取消注释，宏替换，条件编译**
**gcc -E test.c -o test.i**
**-E从现在开始进行程序翻译，当你作为预处理，就停下来**
**-o形成临时文件**
**Preprocessing**

**gcc -E test.c -o test.i -DLIC  宏不能隔开的**

![image-20261213210131938](../picture/image-20261213210131938.png)

**/usr/include/stdio   头文件的路径。**

**2    编译：c变成汇编代码**
**头文件最大的意义**
**写代码，支持代码自动补全**
**gcc -S test.c -o test.s**
**Assembly**
**-S形成形成汇编代码**

**3    汇编:变成二进制目标文件,不能执行**
**gcc -c test.s -o test.o**
**上面都是只在编译程序员写的代码**
**编译：complie**

**4   链接：将自己的代码和库的代码链接起来**
**我写的代码和c标准库的代码链接起来**
**形成可执行程序，可执行的二进制程序 库 + 你的代码·**

**gcc -E test.c -o test.i  process**
**gcc -S test.c -o test.s  assembly**
**gcc -c test.c -o test.o  complie**

**总结ESc  iso**

**动静态链接**
  **自己写的代码和库是两码事**''

  **c标准库，是别人已经写好了的，我们直接使用。**

  **我们使用库中函数的代码，我们写了函数的调用，没有函数的实现**

  **只有当链接的时候，对应的代码才和我们的代码关联起来。**

  **链接的本质：我们的调用库函数的时候，和标准库是如何关联起来的？**

**动态链接：**
  	**int x = 10;**
  	**int z = 100;**
  	**printf("helll"); 去标准库里面找**

**静态链接：**
  	**int x = 10;**
  	**int z = 100;**
  	**printf("helll");  写在文件里面,拷贝一份。**

**动态链接形成的文件小     体积小加载大内存更方便   节省资源，内存，磁盘，网络。**
**静态链接形成的文件大   不受库升级和删除的影响    形成的可执行程序体积大，网络，磁盘，内存。**

**ldd 查看已经编译好的可执行文件依赖的库。**

**file 查看文件的动静态链接。**

```bash
total 48
-rwxr-xr-x 1 root root 16424 Dec 14 12:42 app_c
-rwxr-xr-x 1 root root 17088 Dec 14 12:43 app_cpp
-rw-r--r-- 1 root root    74 Dec 14 12:42 test.c
-rw-r--r-- 1 root root    97 Dec 14 12:42 test.cpp
[root@lic dri]# 
[root@lic dri]# 
[root@lic dri]# ldd app_c
	linux-vdso.so.1 =>  (0x00007fff9fda3000)
	libc.so.6 => /lib64/libc.so.6 (0x00007f1a719e6000)
	/lib64/ld-linux-x86-64.so.2 (0x00007f1a71db4000)
[root@lic dri]# ldd app_cpp 
	linux-vdso.so.1 =>  (0x00007ffc7afdd000)
	libstdc++.so.6 => /root/.VimForCpp/vim/bundle/YCM.so/el7.x86_64/libstdc++.so.6 (0x00007f43ee12a000)
	libm.so.6 => /lib64/libm.so.6 (0x00007f43ede28000)
	libgcc_s.so.1 => /lib64/libgcc_s.so.1 (0x00007f43edc12000)
	libc.so.6 => /lib64/libc.so.6 (0x00007f43ed844000)
	/lib64/ld-linux-x86-64.so.2 (0x00007f43ee4ab000)
[root@lic dri]# 
```

**动态库   libxxxx.so      libc.so
静态库   libyyyy.a        libc.a**

**g++ test.cpp -o app_cpp_static -static**

**g++ test.cpp -o app_cpp_static -static**

**默认是动态库**
**我们的指令    file /usr/bin/ls          ldd /usr/bin/ls**

**这个库的程序很多，但是库有几份？一份。动态库--->共享库**

**下载一个c语言写的软件，还需要下载c标准库吗？ 必须的**

**静态链接是拷贝静态库的代码。**
  **系统里必须存在.a结尾的静态库。**

**一般而言系统自动携带动态库。大量的c/c++代码需要动态库。静态库一般需要自己安装**

**系统为了我们能够编程提供了**
  **1.系统给我们提供 标准库.h(告诉我们怎么用)** 
  **2.标准的动静态库(告诉们，方法我有实现，来找我吧)**

  **我的程序 = 我的代码 + 库的代码 = 可执行程序**

**windows下原理一样的   动态.dll     静态.lib**



# 4.Linux调试器



# 5.make

**makefile**
**make是一个命令**
**makefile是一个文件**

**makefile存在的意义就是为了构建项目**

**依赖关系：第一行**
**依赖方法：第二行**
**源文件没有编写，make不会再编译的   大型项目编译会很费时间的**

**伪目标的意义**
**.PHONY修饰的命令，总是被执行的**

**gcc/g++是如何知道我的文件需要重新编译呢？**

**access:访问时间的变化，不一定会马上访问马上修改的。**
**modify:修改文件的内容**
**change:文件的属性(修改了文件的内容，文件的属性就会改变的)**

**文件内容一般是访问多一些。(访问不一定修改，修改一定访问的)**
**access被更改的时间太多了，就需要更多次的IO**
**R权限给你了，不关心你的访问时间。访问一段时间才会修改的。**

**gcc/g++是如何知道我的文件需要重新编译呢？**
  **1.源文件和可执行程序**
  **2.第一次可执行的modify >>> 源文件的modify**
  **3.修改源文件的  
  4.源文件的modify >>> 可执行程序的时间**

**touch 更新文件的时间**
**.PHONY 不管modify时间和可执行程序的时间**
**每次到给我直接执行**

**make默认执行第一条指令**
**make默认只形成一个可执行文件**

**gcc -E test.c -o test.i**
**gcc -S test.i -o test.s**
**gcc -c test.s -o test.o**
**gcc test.o -o test**

**sleep期间一定完成打印了 数据在哪里？**

```c++
#include<stdio.h>
#include<unistd.h>

int main()
{
  printf("you can see me......");
  printf("you can see me......\n");
    
  fflush(stdout);                                                                                                                                                                                                                                        
  sleep(2);
  return 0;
}
```

**回车：回到行首 \r  换行：换行     \n  就是回车换行**

```c++
#include <stdio.h>
#include <unistd.h>

int main()
{
    int n = 100;
    while (n)
    {
        printf("剩余时间：%2d \r", n--);
        fflush(stdout);
        sleep(1);
    }
    return 0;
}
```

## 进度条

```c++
#pragma once  

#include <stdio.h>
#include <string.h>
#include <unistd.h>

#define NUM 101
#define STYLE '#'
extern void Proncess(); 
```

```c++
#include "process.h"
   
void Proncess()
{
  int cnt = 0;
  char bar[NUM];
  memset(bar, '\0', sizeof(bar)); // 这里面全部设置为 \0
  const char* cursor = "|/-\\"; // 旋转光标符号

  while(cnt <= 100)
  {
    printf("[%-100s][%-3d%%][%c] \r", bar, cnt, cursor[cnt % 5]);
    fflush(stdout);
    bar[cnt] = STYLE;
    cnt++;
    // sleep(1);
    usleep(50000);
  }

  printf("\n");
}
```

```c++
#include "process.h"

int main()
{
  Proncess(); 
  return 0;
}
```





# 6.git 

