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

```c++
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main()
{
	vector<int> v{ 1,2,4,5,5,6,7 };
	string str{ "lichermionex" };
	reverse(v.begin(), v.end()); // 必须是双向迭代器

	sort(v.begin(), v.end()); // 随机迭代器

	// 去重算法set容器就行了


	return 0;
}
```

```c++
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <functional>
using namespace std;

int main()
{
	// 全排列算法--双向迭代器和数据有序
	vector<int> v{ 1,2,3,4,5,6 };
	sort(v.begin(), v.end(), greater<int>());
	sort(v.begin(), v.end());

	do {
		for (const auto& e : v)
		{
			cout << e << " ";
		}
		cout << endl;
	} while (next_permutation(v.begin(), v.end()));


	return 0;
}
```

## 2.3 迭代器

**迭代器是一种设计模式，让用户通过特定的接口访问容器的数据，不需要了解容器内部的底层数据结构。 C++中迭代器本质：是一个指针，让该指针按照具体的结构去操作容器中的数据。**

**数组的指针也可以看做随机迭代器，因为他们具备相同的功能。 string/vector的迭代器 也是随机迭代器。**

# 2.4 适配器

**适配器：又接着配接器，是一种设计模式，简单的说：需要的东西就在眼前，但是由于接口不对而无法使 用，需要对其接口进行转化以方便使用。即：将一个类的接口转换成用户希望的另一个类的接口，使原本接 口不兼容的类可以一起工作。**

**stack、queue默认是对deque封装而来的，当然也可以用vector和list去适配。**

**priority_queue也是vector的适配， 不过是vector上面使用堆算法。**

# 2.5 仿函数

**仿函数：一种具有函数特征的对象，调用者可以像函数一样使用该对象 ，为了能够“行为类似函数”，该对象 所在类必须自定义函数调用运算符operator()，重载该运算符后，就可在仿函数对象的后面加上一对小括号，以此调用仿函数所定义的operator()操作，就其行为而言，“仿函数”一次更切贴。 **

**priority_queue: 仿函数控制大小堆。**

**map/set: 仿函数控制key比较大小**

**unordered_map/ unordered_set 仿函数控制key转换成整型，进行映射。**

**set：仿函数控制数据比较大小，控制是升序还是降序。**

**仿函数能做的事情，函数指针也可以  lambda表达式也可以。**

# 2.6 空间配置器

# 3. STL框架



![image-20261211101920271](../picture/image-20261211101920271.png)

![image-20261211101944628](../picture/image-20261211101944628.png)



