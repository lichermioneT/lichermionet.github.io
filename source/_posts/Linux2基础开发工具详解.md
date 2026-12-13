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

**预处理：头文件展开，取消注释，宏替换，条件编译**
**gcc -E test.c -o test.i**
**-E从现在开始进行程序翻译，当你作为预处理，就停下来**
**-o形成临时文件**
**Preprocessing**

**gcc -E test.c -o test.i -DLIC  宏不能隔开的**

![image-20261213210131938](../picture/image-20261213210131938.png)

**/usr/include/stdio   头文件的路径。**



**编译：c变成汇编代码**
**头文件最大的意义**
**写代码，支持代码自动补全**
**gcc -S test.c -o test.s**
**Assembly**
**-S形成形成汇编代码**

**汇编:变成二进制目标文件,不能执行**
**gcc -c test.s -o test.o**
**上面都是只在编译程序员写的代码**
**编译：complie**

**链接：**
**我写的代码和c标准库的代码链接起来**
**形成可执行程序，可执行的二进制程序 库 + 你的代码·**

**ESc**
**iso**

**gcc -E test.c -o test.i  process**
**gcc -S test.c -o test.s  assembly**
**gcc -c test.c -o test.o  complie**

# 4.Linux调试器



# 5 .git 

