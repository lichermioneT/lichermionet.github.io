---
title: Linux常用命令与权限详解：文件、查找、压缩与权限模型
date: 2026-08-20 13:10:00
categories:
  - Linux
tags:
  - Linux
  - Shell
  - Linux命令
  - 文件权限
  - chmod
  - find
  - grep
  - tar
order: 2
permalink: "2026/08/20/Linux2常用命令与权限详解/"
legacy_paths:
  - "2026/08/20/Linux常用命令与权限详解/"
---

# 1 Linux背景

**Linux 是一种开源、免费、类 Unix（Unix-like）的操作系统内核，最初由芬兰大学生 Linus Torvalds（林纳斯·托瓦兹）于 1991 年开发。**

**Linux 的诞生主要受到 Unix 操作系统、MINIX 操作系统以及 GNU 自由软件运动的影响。**

## 1.1  OS定位

**什么是操作系统？今天只是一个概念。**

**操作系统是一款管理软件，管理软件和硬件。**

​	**应用软件：world ppt  excel....               客户
​	操作系统：Windows, Linux macos....  老板
​	驱动设备：声卡驱动，网卡驱动....          组长
​	硬件：       CPU,磁盘...                            码农**

**OS对下管理好软硬件资源（手段）OS对上提供稳定，安全，高效率的运行环境（目的）**

 **操作系统承上启下。**

 **操作系统是一款管理软件，管理软件和硬件。**

 **驱动是软件，和底层硬件交互。**

 **操作系统是一款软件，软件管理软件,软件管理硬件。人管理人，人管理设备。**

 **操作系统要求稳定，软件是操作系统之上安装的。**

# 2Linux下基本指令

**Alt + Enter:xshell全屏**

**linux指令的本质：linux基本指令就是windows下的基本操作。**

**图形化界面本质是也是命令行操作。在操作系统层面，没有区别的,一模一样。**

**linux指令是我们学习 linux 操作系统的重要手段。更靠近操作系统。  早期--键盘--都是命令行。**



## 2.1 ls 指令

 **ls == list:列出当前目录的文件和目录。**

 **ls -a:显示当前全部文件（包括隐藏文件）和目录。a=all**

​    **.   当前目录**

​    **..  上级目录**

​    **以点开头的文件就是隐藏文件。**

​    **隐藏文件：这个文件如果没有特别要求你不需要操作它。**

 **ls -l :显示当前目录文件和目录更详细的信息。l = long**

 **ls -d :显示目录本身的属性。不进入目录里面。d =directory**



## 2.2 pwd

 **pwd指令**

 **pwd = Print Working Directory:显示当前用户所在的路径。**



## 2.3 cd

**cd指令**
**cd = change directory:切换路径。**

**cd ..:           切换上级目录**

**cd -:            切换热点路径切换,最近一次所处的路径。跳转到上一次的路径。**

**cd + 路径：切换到你想去的路径**

**cd ../..         切换两级目录**

**cd ~:           切换到当前用户的家目录。**

**~ 特定用户登录的时候默认路径。 /home/usr/, /root**

​	**whoami: 用户是谁**

​	**window:也存在家目录。**

**相对于自身当前所处的路径，进行文件定位，相对路径。**

**相对路径简单。**

**绝对路径一般都是官方的配置文件的项目。**

![image-20261212144646112](../picture/image-20261212144646112.png)

**linux目录下：目录里面，可以再放目录吗？当然可以的。**

**一个目录里面既可以是目录又可以是普通文件的。**

**几乎任何操作系统文件的目录组织结构是一颗多叉树。**

**为什么使用一个路径来标识一个文件？**
	**我们一般从根目录开始到指定路径下， 路径+文件名 == 具有唯一性的。**

​	**tree -L number  显示几级目录**

## 2.4 如何理解文件

**如何理解文件？**
**文件本身？**
	**创建一个空文件，占不占磁盘空间？必须占的！**

​	**文件 = 文件的内容 + 文件的属性（元数据）**

​	**文件的属性是数据吗？一定是数据，一定要占空间。**

​	**文件 == 文件内容数据 + 文件属性数据。**

​	**学习操作文件的方法：操作文件内容的 + 操作文件属性的。**
​	
**文件之间？（普通文件vs目录）**

​	**普通文件**

​	**目录文件--->文件夹--->保存其它文件的场所。**



## 2.5  touch指令

**功能：touch命令参数可更改文档或目录的日期时间，包括存取时间和更改时间，或者新建一个不存在的文件。**

**touch：创建一个普通文件。**

**touch:也可以更新文件时间**

**linux下文件不区分文件后缀名。**

​	**stat指令**
​	**status == stat,状态指令**
​	**时间在程序里面很重要的。**

​	**Access: 2025-09-11 13:27:32.636697426 +0800:   访问文件内容的时间**
​	**Modify: 2025-09-11 13:27:32.636697426 +0800:    修改文件内容的时间,修改了内容，文件的属性也就变化了,所以下面的时间也要变化的**
​	**Change: 2025-09-11 13:27:32.636697426 +0800:   修改文件属性的时间**



## 2.6 mkdir指令

**mkdir指令
mkdir ==  make directory,创建一个新的目录
mkdir dir 创建一个空目录
mkdir -p a/b/c/d 递归创建一个目录
所以记住：mkdir -p = make directory with parents（创建目录及其父目录）！**

**rmdir指令
rmdir == remove directory 删除目录。基本很少用的。**

### 总结

```
应用软件
操作系统:是一款软件，管理软件硬件。
驱动设备
硬件

基本指令是在做什么事情？就是window的基本操作。
图形化界面 == 命令行。

文件 == 文件属性 + 文件内容属性。
学习操作文件的方法：
操作文件内容
操作文件属性

普通文件和目录文件。
隐藏文件和隐藏目录。ls a显示。
路径分割符号

whoami
家目录、根目录、热点目录、上级目录。
/home/xxx
/root

相对路径、绝对路径。

touch创建一个普通文件。
三个时间。
访问时间
修改时间
改变时间

mkdir -p a/b/c/d
parent：创建带父目录的目录
```



## 2.7 rm 指令

**rmdir  只能删除空文件夹**

**rm     -r(recursive)            递归删除文件
rm     -f(force)                    强制删除不提示信息
rm    -i(interactive)           交互式的删除文件，需要确认下一删除。**

**rm 默认删除普通文件，删除目录需要带参数。**



## 2.8 man指令

**sudo  yum install -y man-pages**

![image-20261212184850411](../picture/image-20261212184850411.png)

**f 就是 front往前  b 就是 back往回   q退出。Enter回车就是一行一行出现。空格翻页。**



## 2.9 cp指令

**cp指令**
**copy == cp**
**cp -r(recursive)递归拷贝目录的内容： 注意目录内容需要递归拷贝。**
**cp -i(interactivate)交互式拷贝**
**cp -f(force)**

**cp指令天生不递归**

**cp指令天生不递归**

## 2.10 mv指令

**mv指令**
**move == mv 移动剪切指令**
**mv file1 file2原地move就是rename**
**mv dir1 dir2: move移动文件夹不需要携带 r   dir1 到 dir2里面**
**mv file1 file2:改名**
**mv指令天生就是递归的操作**
**mv指令天生就是递归的操作**
**mv指令天生就是递归的操作**



## 2.11 cat

**tac指令:反过来显示文件的内容。**
**cat指令:正序来显示文件的内容。**
**cat -n file.txt   带行号显示**
**concatenate（连接） == cat**



## 2.12 more指令

​	**more -n  file  显示文件需要 f b 进行查看。**

## 2.13less指令

​	**也是查看大文件。**

​	**大型代码  日志文件 大文件。**



## 2.14 tail 和 head

**tail -n 尾部几行   head -n 前部几行**

**tail -n:显示文件的最后n行**
**head -n:显示文件的最前n行**

**tail file：默认后面十行**
**head file:默认后面十行**

**// 先显示0-1010,然后从1010返回显示十行**
**head -1010 file5 | tail -10**
**管道命令符号|**
**进程通信和原理，特地讲管道的实现原理和编码**

**head -1000 file | tail -10**
**1.head -1000 file:默认往显示器打印数据**
**2.|写到管道里面**
**3.tail -10从管道里面拿数据**

**程序会默认打开三个文件流  linux指令也是程序。**
**extern FILE*  stdin  标准输入 键盘**
**extern FILE*  stdout 标准输出 显示器**
**extern FILE*  stderr 标准错误 显示器**
**Linux下一切皆文件, 键盘显示器也是文件**

```c
#include <stdio.h>
#include <ctype.h>

int main()
{
  int c = 0;
  while((c = fgetc(stdin)) != EOF)
  {
    c = toupper(c);
    fputc(c, stdout);
  }

  return 0;
}
```



## 2.15 date

**date +%Y%m%d-%H-%M-%S**

**date +%s**

![image-20261212195318491](../picture/image-20261212195318491.png)

**date +%Y-%m-%d-%H-%M-%S  -d@1797076457**

## 2.16cal

**cal**
**calendar==cal**
**cal -3**
**cal -y**
**cal -j**
**时间的重要性**

### 总结

````
rm -r(recursive)
cp -r(recursion)
mv
man
commamd --help
cat
tac
more
less
|
timestamp
date
cal
whatis command:一句话直奔主题
````



## 2.17 find

**find指令**
**find 路径 -name test.c** 
**find ~ -name test.c**
**find ~ -name *.c 以.c为结尾的文件。**
**find搜索文件的时候，可能访问磁盘，可能效率低下**

**find / -name stdio.h**

**which ls， which pwd   指令在那个文件夹。只用来搜索指令的**

**alias lic = 'll'   取别名**

**which command:指令在那个文件下**
**which只用来搜索命令**
**为什么我自己写的命令必须带路径？？**
**whereis:在特定路径先，查找指定的文件名对应的指令或者文档**

## 2.18 grep指令

**grep指令:文本内容的行过滤工具**
**global regular expression print = grep**
**grep '999' file**
**grep -n '222' file4  显示行号**

**grep -i 'lic' file4  忽略大小写**

**grep -v 'lic' file4  反向匹配**

**grep**
**默认，会匹配文本中的关键字，匹配上的会进行显示的**
**-i:忽略大小写**
**-n:显示行号**
**-v:反向匹配**
**grep可以和其它指令结合**



**wc -l 统计行数**

**grep '999' file4 | wc -l**

**sort:排序  sort  file**

**uniq:去重  uniq file**



## 2.19 zip/unzip指令

**zip/unzip指令**
**zip -r 递归处理文件 不然就是一个空文件**
**zip -r myname.zip f1 f2 f3...**
**zip默认是压缩一个文件目录**

**unzip 你的压缩包 解压到当前**
**unzip 你的压缩包 -d 解压到指定的路径**
**为什么需要解压打包呢？**
**互联网-->很多大小文件的-->便于传输和保存。(将多个文件 保存一个文件)-->高效传输**

**zip zipname.zip 需要压缩的文件，注意压缩目录需要携带指令 -r**
**zip指令没有自带递归处理**

**tar指令是默认递归的，不需要携带-r**
**tar**
**tape archive == tar 磁带归档**
**主语f在最后面**
**tar -czvf my.tgz file 打包**
**tar -xzvf my.tgz 解压**
**-t:不打开压缩文件，直接查看压缩文件。**
**-v:解压或者压缩的时候，同步显示压缩列表。**
**-C:解压到执行目录先**

**tar -xzvf my.tgz -C 指定路径**
**-c create   创建压缩包**
**-x extract  解压**
**-v verbose  显示过程**
**-f file     指定文件名**

**tar -tf  my.tag  查看 内容**



## 2.20 关机

**shutdown **

**-h ： 将系统的服务停掉后，立即关机。**

**-r ： 在将系统的服务停掉之后就重新启动**

**-t sec ： -t 后面加秒数，亦即『过几秒后关机』的意思**



## 其它

**bc
basic calculator == bc
bench calculator == bc**

**uname**
**unix name == uname**
**uname -r (--kernel-release)**
**uname -a (all)**
**uname -m (--machine)**

**云服务器永不关机的！！！**
**关机你怎么开机。**

**lscpu:查看CPU信息**
**lsmem:查看内存信息**
**df -h:查看磁盘使用情况**
**who:查看当前linux登录用户**
**whoami:用户是谁**

# 3shell命令以及运行原理

**shell**
**命令行解释器(command interpreter):命令行提示符，以及可以输入指令并且可以执行**
**shell** 

**linux内核:执行指令。**
**shell:可能会创建一个新的进程。**
**用户指令:不善于和操作系统打交道。**
**用户指令 → Shell → 系统调用 → Linux内核 → 硬件**
    **↑             ↑                 ↑**
**(用户空间)  (命令解释)  (内核空间)**

![image-20261213132935726](../picture/image-20261213132935726.png)

**shell存在的意义，变相的保护操作系统。**
**执行指令，通过派生子进程的方式 执行用户的指令，shell本身并不执行对应的指令。**

**linux的shell和win的图形界面本质上是等价的。**
**shell外壳程序。**
**bash一种shell外壳。**

**bash也是有一个程序。**


### 总结

```
Linux内核
shell
用户指令

linux是一个多用户的操作系统。

不切换用户，让普通用户以root身份执行一条指令
sudo
super user do == sudo

什么是权限呢？
权限是约束某一类某一个人的。
目标对象的属性
```

# 4Linux权限的概念

**权限：**
**1.基本的具体用户认识**
	**1.root 用户 超级管理员(密码保护好)**
	**2.普通 用户 一般用户 受权限约束的用户**
	**普通用户变root--> su / su -**
	**root-->变普通用户 su xxx**
	**sudo借用root的身份执行一条指令。**



**2.权限的周边认识(是什么，为什么，怎么办(设置，取消), 没有权限，会出现什么问题？**

**什么是权限呢？**
**权限是约束某一类某一个人的。**
**目标对象的属性**

**一件事情是否允许谁被做。**
**文件 = 人 + 文件属性**

**人：约束的是某些角色。**
**文件的角色**
**owner:拥有者 u  只能是一个人**
**group:所属组 g 一个组**
**other:其它人 o 剩下的就是其他人**

**all： u g o**

**为什么会存在所属组呢？**
	**方便管理**

![image-20261213140216241](../picture/image-20261213140216241.png)

**目录的属性**

**r:read，能够看到目录文件的内容**
**w:write，能够在文件里面写，创建文件**
**x:execute，能够进入文件里面**

**目录文件一般是 r-x配合。**

**文件的属性**

**r:read，能够看文件的内容**
**w:write，能够在文件里面写**
**x:execute，能够执行文件**



**文件 == 文件内容 + 文件属性**
**linux不靠文件的后缀名区文件类型。如果要使用仅仅给用户一个提示，本质后缀名就是文件名的一部分o，linux不去，并不代表软件不进行区分。例如gcc需要**
**通过ll指令第一个字符区分文件类型**
**-：普通文件（源代码，库文件 ，可执行程序 ，文档压缩包)**
**d:  目录文件**
**c:   字符设备文件--->键盘，显示器。**
**b:  块设备---->磁盘文件**
**l:  链接文件--->快捷方式**
**p:  管道文件--->  进程间通信方式**
**s:  socket文件**

![image-20261213135741994](../picture/image-20261213135741994.png)

```shell
chmod u+r test.txt
chmod u+w test.txt
chmod u+x test.txt
chmod u-r test.txt
chmod u-w test.txt
chmod u-x test.txt

chmod g+rwx test.txt
chmod g-rwx test.txt

chmod o+rwx test.txt
chmod o-rwx test.txt

chmod u+rw, g-rw, o+rx test.txt

chmod a-r test.txt
chmod a+x test.txt

// chmod换成chgrp
chown lic test.txt // 一般需要root
chgrp lic test.txt // // 一般需要root
chown lic:lic test.txt
// rwx 421
chmod 777 test.txt
```

**剩下的就是其它人了**



**file**
**file用来辨识文件的**

**为什么要有权限呢？**
**权限的存在方便我们进行安全管理的。**

**为什么我们创建的文件和目录的权限使我们看到的样子？**
**linux的规定目录的起始权限是777**
**linux的规定文件的起始权限是666**
**umask 0022**
**凡是在umask出现的权限都必须在起始权限里面去掉。**

![image-20261213154732091](../picture/image-20261213154732091.png)

**基本上目录有r就有x权限**
**目录的**
**r:能够看到文件的东西**
**w:能够在目录里面创建东西**
**x:能够进入目录**

**能够进入能够看**

**基本文件**
**r:less, more, less**
**w: echo , >**
**x: python脚本， shell脚本**

**目录文件**
**r:ls**
**w:能够在文件里面创建或者删除文件**
**x:cd 能够进去**



## 4.1 粘滞位
