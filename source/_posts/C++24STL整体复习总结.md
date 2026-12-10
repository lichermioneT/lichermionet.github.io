---
title: C++ STL整体复习总结：六大组件、容器、算法与迭代器体系
date: 2026-08-15 15:00:00
categories:
  - C++
tags:
  - C++
  - STL
  - 容器
  - 算法
  - 迭代器
  - 仿函数
  - 空间配置器
order: 24
permalink: "2026/08/15/C++24STL整体复习总结/"
legacy_paths:
  - "2026/08/15/C++STL整体复习总结/"
---

# 1. STL的本质

**通俗说：STL是 Standard Template Library(标准模板库)，是高效的C++程序库，其采用泛型编程思想对常见数据结构(顺 序表，链表，栈和队列，堆，二叉树，哈希)和算法(查找、排序、集合、数值运算...)等进行封装，里面处处 体现着泛型编程程序设计思想以及设计模式，已被集成到C++标准程序库中。具体说：STL中包含了容器、适 配器、算法、迭代器、仿函数以及空间配置器。**

# 2. STL的六大组件

## 2.1 容器

**序列式容器：array(静态数组)，string(字符串)，vector(动态顺序表)， forward_list: 带头单节点的链表。 list:带头双向循环的链表。 deque：动态二维数组。**

**容器适配器：stack 和 queue 底层是对 deque的封装。 prrority_queue 默认大堆。**

**关联式容器：红黑树 map set  multimap  multiset  哈希表  unordered_set  unordered_set  unordered_multiset  unordered_multimap**

**bitset 了解一下。**

**容器**

![image-20261210210954209](../picture/image-20261210210954209.png)

**六大组件的关系**

![image-20261210211453312](../picture/image-20261210211453312.png)

**重点 string vector list + map/set unordered_map  unordered_set **

**迭代器：正向+反向   const迭代器和非const迭代器。**

**迭代器：单向，双向，随迭代器。**

**单向 forward_list unordered_xxx  支持++**

**双向 list  map/set  支持++ --**

**随机 string deque array vecotr 支持++ -- + -**

![image-20261210212547861](../picture/image-20261210212547861.png)

![image-20261210212600747](../picture/image-20261210212600747.png)

## 2.2 算法

```c++
#include <iostream>
#include <vector>
using namespace std;

void print(const vector<int>& v)
{
	for (const auto& e : v)
	{
		cout << e << " ";
	}
	cout << endl;
}

int main()
{
	vector<int> v1{ 1,2,3,4,5 };
	vector<int> v2{ 10,20,30,40,50 };
	swap(v1, v2); // c98这里涉及到深拷贝 c11里面是移动构造，移动赋值。
	print(v1);
	print(v2);
	v1.swap(v2);  // 浅拷贝
	print(v1);
	print(v2);

	return 0;
}
```





