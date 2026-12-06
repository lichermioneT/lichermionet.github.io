---
title: C++ STL 关联式容器：map、set 与红黑树原理
date: 2026-07-30 10:00:00
categories:
  - C++
tags:
  - C++
  - STL
  - map
  - set
  - AVL树
  - 红黑树
order: 17
permalink: "2026/07/30/C++17map和set/"
legacy_paths:
  - "2026/07/30/map和set/"
---

# 1. 关联式容器

**序列式容器：string vecotr list stack queue arrary** 

**关联是容器：里面存放的是<key, value>**

# 2. 键值对

```c++
#include <iostream>
#include <string>
using namespace std;

int main()
{
	pair<int, string> p(1, "one"); // 结构体
	cout << p.first << " " << p.second << endl;

	auto p2 = make_pair(2, "two"); // 模板函数
	cout << p2.first << " " << p2.second << endl;

}
```

# 3. 树形结构的关联式容器

## 3.1 set

```c++
#include <iostream>
#include <set>
using namespace std;

int main()
{
	set<int> s;
	s.insert(2);
	s.insert(3);
	s.insert(6);
	s.insert(6);
	s.insert(6);

// 1.迭代器遍历
	set<int>::iterator it1 = s.begin();
	while (it1 != s.end())
	{
		cout << *it1 << " ";
		++it1;
	}
	cout << endl;

// 2.迭代器遍历
	set<int>::const_iterator it2 = s.cbegin();
	while (it2 != s.cend())
	{
		cout << *it2 << " ";
		++it2;
	}
	cout << endl;

// 3.迭代器遍历
	set<int>::reverse_iterator it3 = s.rbegin();
	while (it3 != s.rend())
	{
		cout << *it3 << " ";
		++it3;
	}
	cout << endl;

// 4.迭代器遍历
	set<int>::const_reverse_iterator it4 = s.crbegin();
	while (it4 != s.crend())
	{
		cout << *it4 << " ";
		++it4;
	}
	cout << endl;

// 5.范围for

	for (auto e : s)
	{
		cout << e << " ";
	}
	cout << endl;

	return 0;
}
```

## 3.2 容量

```c++
#include <iostream>
#include <set>
using namespace std;

int main()
{
	set<int> s;
	s.insert(2);
	s.insert(3);
	s.insert(6);
	s.insert(6);
	s.insert(6);

	cout << s.size() << endl;
	cout << s.empty() << endl;

	return 0;
}
```

## 3.3 删除

**迭代器删除：返回的是下一个迭代器。**

**传值删除：返回的是实际删除元素的个数。**

```c++
#include <iostream>
#include <set>
using namespace std;

int main()
{
	set<int> s;
	s.insert(2);
	s.insert(3);
	s.insert(6);
	s.insert(6);
	s.insert(6);

// 1.迭代器删除的必须是合法的位置
	set<int>::iterator it = s.find(2);
	if (it != s.end())
	{
		it = s.erase(it);
	}

	cout << "迭代器删除后的返回值:" << *it << endl;

	for (auto e : s)
	{
		cout << e << " ";
	}
	cout << endl;

// 2.传值删除就是有就删除无就不是删除。

	int i = s.erase(1);
	cout << "i : " << i << endl;

	i = s.erase(77);
	cout << "i : " << i << endl;

	i = s.erase(3);
	cout << "i : " << i << endl;

	for (auto e : s)
	{
		cout << e << " ";
	}
	cout << endl;

	return 0;
}
```

## 3.4其它

```c++
#include <iostream>
#include <set>
using namespace std;

int main()
{
	set<int> s;
	s.insert(2);
	s.insert(3);
	s.insert(6);
	s.insert(6);
	s.insert(6);

// 1.统计元素的个数
	cout << s.count(2) << endl;

// 2.清理空间
	s.clear();

	return 0;
}
```

**算法提供的 find函数只能是序列容器的。**

## 3.4map

**遍历**

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	map<int, string> m;
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(2, "two"));
	m.insert(make_pair(3, "three"));
	m.insert(make_pair(4, "four"));
	m.insert(make_pair(5, "five"));

// 注意迭代器是指针类型
// 1.迭代器遍历
	map<int, string>::iterator it1 = m.begin();
	while (it1 != m.end())
	{
		cout << it1->first << " " << it1->second << endl;
		++it1;
	}
	cout << endl;

// 2.迭代器遍历
	map<int, string>::const_iterator it2 = m.cbegin();
	while (it2 != m.cend())
	{
		cout << it2->first << " " << it2->second << endl;
		++it2;
	}
	cout << endl;

// 3.迭代器遍历
	map<int, string>::reverse_iterator it3 = m.rbegin();
	while (it3 != m.rend())
	{
		cout << it3->first << " " << it3->second << endl;
		++it3;
	}
	cout << endl;

// 4.迭代器遍历
	map<int, string>::const_reverse_iterator it4 = m.crbegin();
	while (it4 != m.crend())
	{
		cout << it4->first << " " << it4->second << endl;
		++it4;
	}
	cout << endl;

// 注意范围for是对象
// 5.范围for
	for (auto e : m)
	{
		cout << e.first << " " << e.second;
	}
	cout << endl;

	return 0;
}
```

**统计次数**

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	string str[]{ "西瓜","西瓜", "西瓜", "西瓜", "西瓜", "西瓜", "南瓜","南瓜", "南瓜", "南瓜", "南瓜", "南瓜", "北瓜"};
	map<string, int> m;

	for (const auto& e : str)
	{
		map<string, int>::iterator it = m.find(e);
		if (it != m.end())
		{
			it->second++;
		}
		else
		{
			m.insert(make_pair(e, 1));
		}
	}

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;

	return 0;
}
```

## 3.5[]

**[] 插入+修改  或者 修改。  一般不用进行查找。**

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	map<string, int> m;
	pair<map<string,int>::iterator, bool> it = m.insert(make_pair("string", 1));
	if (it.second)
	{
		cout << it.first->first << endl;
		cout << it.first->second << endl;
	}

	return 0;
}
```

```c++
(*((this->insert(make_pair(k, mapped_type()))).first)).second
    (this->insert(make_pair(k, mapped_type()))                 // // insert的的返回值是迭代器 + 布尔值
   ((this->insert(make_pair(k, mapped_type()))).first)         // 迭代器
(*((this->insert(make_pair(k, mapped_type()))).first)).second  // 迭代器第二个值
```

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	map<string, int> m;
	string str[]{ "西瓜","西瓜", "西瓜", "西瓜", "西瓜", "西瓜", "南瓜","南瓜", "南瓜", "南瓜", "南瓜", "南瓜", "北瓜" };
	for (auto& e : str)
	{
		pair<map<string, int>::iterator, bool> ret = m.insert(make_pair(e, 1));
		if (!ret.second)
		{
			ret.first->second++;
		}
	}

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;

	return 0;
}
```

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

void print(const map<string, int>& m)
{
	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;
}

int main()
{
	map<string, int> m;
	string str[]{ "西瓜","西瓜", "西瓜", "西瓜", "西瓜", "西瓜", "南瓜","南瓜", "南瓜", "南瓜", "南瓜", "南瓜", "北瓜" };
	for (auto& e : str)
	{
		// 1.水果不在则插入， insert pair<str,0>; 返回插入对象的迭代器的value值的引用
		// 2.水果在，返回已在位置的迭代器的value值
		m[e]++; // 
		/*
		 auto it = m.insert(e,int()); // 迭代 + bool
		 it.first; // 迭代器
		 first.second; // 迭代器的二个值
		*/
		// insert
	}

	print(m);

	m["香蕉"];  // 插入 返回key对应value的引用
	print(m);

	m["香蕉"] = 2; // 修改
	print(m);

	cout << m["香蕉"] << endl; // 查找
	print(m);

	m["哈密瓜"] = 5; // 插入+修改
	print(m);

	return 0;
}
```

**1. 增加 insert []**

**2. 删除 erase**

**3. 插入 find**

**4 改 []**

**5 遍历**



## 3.6删除

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	map<string, int> m;
	m.insert(make_pair("one", 1));
	m.insert(make_pair("two", 2));
	m.insert(make_pair("three", 3));
	m.insert(make_pair("four", 4));
	m.insert(make_pair("five", 5));
	m.insert(make_pair("six", 6));

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;

	string str("one");
	auto it = m.find(str);

	auto it2 = m.erase(it);

// 迭代器删除，返回的是下一个元素的位置
	cout << it2->first << endl;
	cout << it2->second << endl;

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;


	return 0;
}
```

```c++
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main()
{
	map<string, int> m;
	m.insert(make_pair("one", 1));
	m.insert(make_pair("two", 2));
	m.insert(make_pair("three", 3));
	m.insert(make_pair("four", 4));
	m.insert(make_pair("five", 5));
	m.insert(make_pair("six", 6));

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;

	string str("one");

	auto it2 = m.erase(str);

// 元素删除，是删除了几个的
	cout << "it2:" << it2 << endl;

	for (auto e : m)
	{
		cout << e.first << " " << e.second << " ";
	}
	cout << endl;


	return 0;
}
```

## 3.7 multiset

```c++
#include <iostream>
#include <set>
#include <string>
using namespace std;

int main()
{
// 允许键值冗余
	multiset<int> m;
	m.insert(1);
	m.insert(1);
	m.insert(22);
	m.insert(22);
	m.insert(33);
	m.insert(33);

	for (auto e : m)
	{
		cout << e << " ";
	}
	cout << endl;

	return 0;
}
```

## 3.8 multimap

**multi_map和map和区别上上面是一样的
附加的是multimap没有operator[]，因为当有多个相同的key是，不知道返回哪个key对应的valuel**

```c++
#include <iostream>
#include <set>
#include <map>
#include <string>
using namespace std;

int main()
{
	multimap<int, string> m;
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));
	m.insert(make_pair(1, "one"));

	for (auto e : m)
	{
		cout << e.first << " " << e.second << endl;
	}

	return 0;
}
```

# 4.1 AVL 树

**1搜索二叉树**

**2.要求树的左右子树的高度差不超过1，树左子树和右子树也满足高度差不超过1.(当前树及所有子树都要满足前面的要求**

**3.为了方便，我们引入平衡因子。  右子树高度-左子树高度。**

```c++
#include <iostream>
using namespace std;

template<class K, class V>
struct AVLTreeNode
{
	AVLTreeNode<K, V>* _left;
	AVLTreeNode<K, V>* _right;
	AVLTreeNode<K, V>* _parent;
	int _bf;
	pair<K, V> _kv;

	AVLTreeNode(const pair<K, V>& kv)
		:_left(nullptr)
		,_right(nullptr)
		,_parent(nullptr)
		,_bf(0)
		,_kv(kv)
	{}
};

template<class K, class V>
class AVLTree
{
	using Node = AVLTreeNode<K, V>;
public:
	// 1.插入节点只会影响它的祖先
	// 2.也不是所有的祖先都会受到印象
	//   cur是parent的左,parent->bf--
	//   cur是parent的右,parent->bf++
	// 3.如果parent->bf==0 parent的高度不变，更新完成。说明parent的bf是1或者-1。变成零把parent低的那边填上了，高度不变，对上层没有影响
	// 4.更新完成parent的bf==1或者parent==-1, parent高度变了继续往上更新。 更新前parent的bf=0,现在-1 or 1.上层有影响继续更新。
	// 5.更新完成parent的bf, 如果parent的bf==2或者parent==-2,出现了问题，现在需要旋转处理
	bool insert(const pair<K, V>& kv)
	{
		if (_root == nullptr)
		{
			_root = new Node(kv);
			return true;
		}
		
		Node* parent = nullptr;
		Node* cur = _root;
		while (cur)
		{
			if (cur->_kv.first < kv.first)
			{
				parent = cur;
				cur = cur->_right;
			}
			else if (cur->_kv.first > kv.first)
			{
				parent = cur;
				cur = cur->_left;
			}
			else
			{
				return false;
			}
		}

		cur = new Node(kv);
		if (parent->_kv.first < kv.first)
		{
			parent->_right = cur;
			cur->_parent = parent;
		}
		else
		{
			parent->_left = cur;
			cur->_parent = parent;
		}

		// 更新平衡因子
		while (parent)
		{
			if (cur == parent->_right)
			{
				parent->_bf++;
			}
			else
			{
				parent->_bf--;
			}

			if (parent->_bf == 0)
			{
				// 高度不变
				break;
			}
			else if (parent->_bf == 1 || parent->_bf == -1)
			{
				// 继续往上更新
				cur = parent;
				parent = parent->_parent;
			}
			else if (parent->_bf == 2 || parent->_bf == -2)
			{
				// 出现问题，需要选择
				// 1.旋转完成之后还是搜索树
				// 2.旋转完成之后还是平衡
				// 
				// 左单旋:parent=2
				// 1.subR的左边给成parent的右边
				// 2.parent变成subR的右边

				/*
				  x 
				    x 
			          x	
				*/
				if (parent->_bf == 2) 
				{
					if (cur->_bf == 1)
					{
						RotateL(parent);
					}
					else if (cur->_bf == -1)
					{
						RotateRL(parent);
					}

				}
				/*
					  x
					x
				  x
				*/
				else if (parent->_bf == -2)
				{
					if (cur->_bf == -1)
					{
						RotateR(parent);
					}
					else if (cur->_bf == 1)
					{
						RotateLR(parent);
					}
				}

				break;
			}
		
		}
		return true;
	}

	void RotateL(Node* parent)
	{
		Node* pparent = parent->_parent;
		Node* subR = parent->_right;
		Node* subRL = subR->_left;

		parent->_right = subRL;
		if (subRL)  // subRL不是空的时候需要指向父亲节点
			subRL->_parent = parent;

		subR->_left = parent;
		parent->_parent = subR;

		// 1.parent是_root,现在subR是整棵树的根
		// 2.parent为根的树只是整颗树中的子树，改变链接关系，那么subR要顶替他的位置
		if (parent == _root)
		{
			_root = subR;
			subR->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = subR;
			else
				pparent->_right = subR;

			subR->_parent = pparent;
		}

		parent->_bf = subR->_bf = 0;
	}

	void RotateR(Node* parent)
	{
		Node* sunL = parent->_left;
		Node* sunLR = sunL->_right;
		Node* pparent = parent->_parent;

		parent->_left = sunLR;
		if (sunLR)
			sunLR->_parent = parent;

		sunL->_right = parent;
		parent->_parent = sunL;

		if (parent == _root)
		{
			_root = sunL;
			sunL->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = sunL;
			else
				pparent->_right = sunL;

			sunL->_parent = pparent;
		}

		parent->_bf = sunL->_bf = 0;
	}

	void RotateLR(Node* parent)
	{
		Node* subL = parent->_left;
		Node* subLR = subL->_right;
		int bf = subLR->_bf;

		RotateL(subL);
		RotateR(parent);

		if (bf == 1)
		{
			parent->_bf = 0;
			subL->_bf = -1;
			subLR->_bf = 0;
		}
		else if (bf == -1)
		{
			parent->_bf = 1;
			subL->_bf = 0;
			subLR->_bf = 0;
		}
		else if(bf == 0)
		{
			parent->_bf = 0;
			subL->_bf = 0;
			subLR->_bf = 0;

		}
	}

	void RotateRL(Node* parent)
	{
		Node* subR = parent->_right;
		Node* subRL = subR->_left;

		int bf = subRL->_bf;

		RotateR(parent->_right);
		RotateL(parent);

		if (bf == -1)
		{
			parent->_bf = 0;
			subR->_bf = 1;
			subRL->_bf = 0;
		}
		else if (bf == 1)
		{
			subR->_bf = 0;
			parent->_bf = -1;
			subRL->_bf = 0;
		}
		else if (bf == 0)
		{
			subR->_bf = 0;
			parent->_bf = 0;
			subRL->_bf = 0;
		}

	}
	void Inorder() const
	{
		InorderHelper(_root);
	}

	bool IsBalance() const
	{
		return IsBalanceHelper(_root) != -1;
	}

	

private:
	void InorderHelper(const Node* root) const
	{
		if (root == nullptr)
			return;

		InorderHelper(root->_left);
		cout << root->_kv.first << " " << root->_kv.second << endl;
		InorderHelper(root->_right);
	}

	int IsBalanceHelper(const Node* root) const
	{
		if (root == nullptr)
			return 0;

		// 获取左子树高度
		int leftHeight = IsBalanceHelper(root->_left);

		// 左子树不平衡
		if (leftHeight == -1)
			return -1;

		// 获取右子树高度
		int rightHeight = IsBalanceHelper(root->_right);

		// 右子树不平衡
		if (rightHeight == -1)
			return -1;

		// 计算真实的平衡因子
		int bf = rightHeight - leftHeight;

		// 判断平衡因子是否正确
		if (bf != root->_bf)
		{
			cout << root->_kv.first << " 平衡因子异常" << endl;
			return -1;
		}

		// 判断当前节点是否平衡
		if (bf > 1 || bf < -1)
		{
			cout << root->_kv.first << " 节点不平衡" << endl;
			return -1;
		}

		// 返回当前子树的高度
		return (leftHeight > rightHeight ? leftHeight : rightHeight) + 1;
	}

private:
	Node* _root = nullptr;
};

int main()
{
	int a[] = { 16, 3, 7, 11, 9, 26, 18, 14, 15 };

	AVLTree<int, int> t;

	for (auto e : a)
	{
		t.insert(make_pair(e, e));

		cout << "插入 " << e << " : "
			<< (t.IsBalance() ? "平衡" : "不平衡")
			<< endl;
	}

	t.Inorder();

	return 0;
}
```

![image-20261201203314286](../picture/image-20261201203314286.png)

![image-20261202155755696](../picture/image-20261202155755696.png)

![image-20261202155928275](../picture/image-20261202155928275.png)

![image-20261202160847998](../picture/image-20261202160847998.png)

![image-20261202160901149](../picture/image-20261202160901149.png)



**1.二叉搜索树----存储数据的时候方便进行高效的搜索。之前的数据结构都是暴利的搜索**

​	**极端情况下--->有序进行插入----二叉搜索树就会退化为链表。效率低下。**

**2.AVL树----在二叉搜索树的基础上加了一个条：左右子树高度差不超过1，左右子树也满足条件。 全部树都满足。**

​	**增删查改搜索效率非常高：OlogN。内存足够将全部中国人放到AVL树中，查找一个人的信息，最多需要31次。 暴力需要14亿次。**

**3.红黑树。**

**AVL树总结**

**增加：1.按照搜索树规则插入 2.b更新平衡因子 3.更新平衡因子的过程出现 -2 2。根据情况进行判断是那种旋转。**

**删除：1.按照搜索树规则删除 2.b更新平衡因子 3.更新平衡因子的过程出现 -1 1。根据情况进行判断是那种旋转。**

\1. 右边插入，父亲平衡因子 `++`，左边插入，父亲平衡因子 `--`。

右边删除，父亲平衡因子 `--`，左边删除，父亲平衡因子 `++`。

\2. 插入后，父亲的平衡因子变成 `0`，说明父亲所在的树高度不变，更新结束。

删除后，父亲的平衡因子变成 `0`，说明父亲所在的树高度变了，继续往上更新。

\3. 插入后，父亲的平衡因子变成 `1/-1`，说明父亲所在的树高度变了，继续往上更新。

删除后，父亲的平衡因子变成 `1/-1`，说明父亲所在的树高度不变，更新结束。

\4. 插入/删除后，父亲的平衡因子变成 `2/-2`，说明不平衡，旋转处理。

# 4.2 红黑树

**1.每个结点不是红色就是黑色**

**2.根节点是黑色的 **

**3.如果一个节点是红色的，则它的两个孩子结点是黑色的 **  **不存在连续的红节点。**

**4.对于每个结点，从该结点到其所有后代叶结点的简单路径上，均 包含相同数目的黑色结点 **

**5.每个叶子结点都是黑色的   (此处的叶子结点指的是空结点)**

**总结1.根式黑的 2.没有连续的红节点  3.每条路径相同的黑节点。**

```c++
#include <iostream>
using namespace std;

enum Color
{
	BLACK,
	RED,
};

template<class K, class V>
struct RBTreeNode
{
	RBTreeNode<K, V>* _left;
	RBTreeNode<K, V>* _right;
	RBTreeNode<K, V>* _parent;
	pair<K, V> _kv;
	Color _c;

	RBTreeNode(const pair<K, V>& kv)
		:_left(nullptr)
		, _right(nullptr)
		, _parent(nullptr)
		, _kv(kv)
		, _c(BLACK)
	{}
};

template<class K, class V>
class RBTree
{
	using Node = RBTreeNode<K, V>;
public:

	bool insert(const pair<K, V>& kv)
	{
		// 1根节点插入
		if (_root == nullptr)
		{
			_root = new Node(kv);
			_root->_c = BLACK;
			return true;
		}

		Node* cur = _root;
		Node* parent = nullptr;
		while (cur)
		{
			if (cur->_kv.first > kv.first)
			{
				parent = cur;
				cur = cur->_left;
			}
			else if (cur->_kv.first < kv.first)
			{
				parent = cur;
				cur = cur->_right;
			}
			else
			{
				return false;
			}
		}

		cur = new Node(kv);
		if (parent->_kv.first < kv.first)
		{
			parent->_right = cur;
			cur->_parent = parent;
		}
		else
		{
			parent->_left = cur;
			cur->_parent = parent;
		}

		// 1.情况1 cur红 parent红色 uncle红色 granfather黑色 
		// 	 解决  cur红 parent黑色 uncle黑色 granfather红色：1.恢复黑色节点数量不变 2.红色的不能连续
		//          1.1如果g是根，把g变成黑色，结束
		//          1.2如果g不根，再见g父亲的颜色 
		//          1.2.1  g父亲的颜色黑色。结束
		//          1.2.2  g父亲的颜色红色。继续往上处理.  g是红色，g父亲也是红色，继续处理。
		// 解法方法 p和u变黑 g变红继续处理

		// 2.情况2 cur红 parent红色 uncle不存在or黑色 granfather黑色 
		// 2.1叔叔不存在  --------------------cur就是新增的节点
		// 2.2叔叔存在但是黑色-----------ur原来是黑的，这里cur变红，是由第一种情况变来的
		// 选择+变色
		

		/*   红       黑
			parent   uncle
		 红
		cur
		*/

		// 3.第三种情况:cur为红，p为红，g为黑，u不存在/u为黑 只不过是折线
		/*   红        黑
			parent   uncle
			     红
				cur
		*/
		cur->_c = RED;
		while (parent && parent->_c == RED)
		{
			Node* grandfather = parent->_parent;
			if (grandfather->_left == parent)
			{
				Node* uncle = grandfather->_right;
				if (uncle && uncle->_c == RED)
				{
					parent->_c = uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}
				else
				{
					if (cur == parent->_right)
					{
						RotateL(parent);
						swap(parent, cur);
					}

					RotateR(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}
			else
			{
				Node* uncle = grandfather->_left;
				if (uncle && uncle->_c == RED)
				{
					parent->_c = uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}
				else
				{
					if (cur == parent->_left)
					{
						RotateR(parent);
						swap(parent, cur);
					}

					RotateL(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}
		}
		_root->_c = BLACK;
		return true;
	}


	void RotateL(Node* parent)
	{
		Node* pparent = parent->_parent;
		Node* subR = parent->_right;
		Node* subRL = subR->_left;

		parent->_right = subRL;
		if (subRL)  // subRL不是空的时候需要指向父亲节点
			subRL->_parent = parent;

		subR->_left = parent;
		parent->_parent = subR;

		// 1.parent是_root,现在subR是整棵树的根
		// 2.parent为根的树只是整颗树中的子树，改变链接关系，那么subR要顶替他的位置
		if (parent == _root)
		{
			_root = subR;
			subR->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = subR;
			else
				pparent->_right = subR;

			subR->_parent = pparent;
		}
	}

	void RotateR(Node* parent)
	{
		Node* sunL = parent->_left;
		Node* sunLR = sunL->_right;
		Node* pparent = parent->_parent;

		parent->_left = sunLR;
		if (sunLR)
			sunLR->_parent = parent;

		sunL->_right = parent;
		parent->_parent = sunL;

		if (parent == _root)
		{
			_root = sunL;
			sunL->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = sunL;
			else
				pparent->_right = sunL;

			sunL->_parent = pparent;
		}
	}

	void Inorder() const
	{
		InorderHelper(_root);
	}

	void InorderHelper(const Node* root) const
	{
		if (root == nullptr)
			return;

		InorderHelper(root->_left);
		cout << root->_kv.first << " " << root->_kv.second << endl;
		InorderHelper(root->_right);
	}

	bool IsBalance()
	{
		if (_root == nullptr)
			return true;

		// 1. 根节点必须是黑色
		if (_root->_c == RED)
			return false;

		// 2. 统计最左路径的黑色节点数量，作为参考值
		int refNum = 0;
		Node* cur = _root;

		while (cur)
		{
			if (cur->_c == BLACK)
				++refNum;

			cur = cur->_left;
		}

		// 3. 递归检查每一条路径
		return Check(_root, 0, refNum);
	}

private:
	Node* _root = nullptr;
	bool Check(Node* root, int blackNum, int refNum)
	{
		// 递归结束，走完一条路径
		if (root == nullptr)
		{
			if (blackNum != refNum)
			{
				cout << "黑色节点数量不相等" << endl;
				return false;
			}

			return true;
		}

		// 遇到黑色节点，计数++
		if (root->_c == BLACK)
		{
			++blackNum;
		}

		// 检查是否存在连续的红色节点
		if (root->_c == RED
			&& root->_parent
			&& root->_parent->_c == RED)
		{
			cout << "存在连续的红色节点" << endl;
			return false;
		}

		// 递归检查左右子树
		return Check(root->_left, blackNum, refNum)
			&& Check(root->_right, blackNum, refNum);
	}
};

int main()
{
	int a[] = { 16, 3, 7, 11, 9, 26, 18, 14, 15 };

	RBTree<int, int> rbt;

	for (auto e : a)
	{
		rbt.insert(make_pair(e, e));

		cout << "插入节点：" << e
			<< " 检查结果：" << rbt.IsBalance() << endl;
	}

	return 0;
}
```



**2**



```c++
#include <iostream>
#include <utility>
using namespace std;

enum Color
{
	BLACK,
	RED,
};

template<class K, class V>
struct RBTreeNode
{
	RBTreeNode<K, V>* _left;
	RBTreeNode<K, V>* _right;
	RBTreeNode<K, V>* _parent;
	pair<K, V> _kv;
	Color _c;

	RBTreeNode(const pair<K, V>& kv)
		:_left(nullptr)
		,_right(nullptr)
		,_parent(nullptr)
		,_kv(kv)
		,_c(RED)
	{ }
};

template<class K, class V>
class RBTree
{
	using Node = RBTreeNode<K, V>;

public:

	bool insert(const pair<K, V>& kv)
	{
		// 1. 根节点插入
		if (_root == nullptr)
		{
			_root = new Node(kv);
			_root->_c = BLACK;
			return true;
		}

		// 2. 按照二叉搜索树的规则寻找插入位置
		Node* cur = _root;
		Node* parent = nullptr;

		while (cur)
		{
			if (cur->_kv.first > kv.first)
			{
				parent = cur;
				cur = cur->_left;
			}
			else if (cur->_kv.first < kv.first)
			{
				parent = cur;
				cur = cur->_right;
			}
			else
			{
				return false;
			}
		}

		// 3. 插入新节点
		cur = new Node(kv);

		if (parent->_kv.first < kv.first)
		{
			parent->_right = cur;
			cur->_parent = parent;
		}
		else
		{
			parent->_left = cur;
			cur->_parent = parent;
		}

		cur->_c = RED;

		// 4. 调整红黑树
		while (parent && parent->_c == RED)
		{
			Node* grandfather = parent->_parent;

			// parent 在 grandfather 的左边
			if (grandfather->_left == parent)
			{
				Node* uncle = grandfather->_right;

				// 情况一：叔叔存在且为红色
				// 变色 + 继续向上处理
				if (uncle && uncle->_c == RED)
				{
					parent->_c = BLACK;
					uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}

				// 情况二、三：叔叔不存在或者为黑色
				else
				{
					// 情况三：左右双旋
					// 先将折线转换成直线
					if (cur == parent->_right)
					{
						RotateL(parent);
						swap(parent, cur);
					}

					// 情况二：右单旋 + 变色
					RotateR(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}

			// parent 在 grandfather 的右边
			else
			{
				Node* uncle = grandfather->_left;

				// 情况一：叔叔存在且为红色
				// 变色 + 继续向上处理
				if (uncle && uncle->_c == RED)
				{
					parent->_c = BLACK;
					uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}

				// 情况二、三：叔叔不存在或者为黑色
				else
				{
					// 情况三：右左双旋
					// 先将折线转换成直线
					if (cur == parent->_left)
					{
						RotateR(parent);
						swap(parent, cur);
					}

					// 情况二：左单旋 + 变色
					RotateL(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}
		}

		// 保证根节点始终为黑色
		_root->_c = BLACK;

		return true;
	}

	void InOrder()
	{
		_InOrder(_root);
		cout << endl;
	}

private:

	// 左单旋
	void RotateL(Node* parent)
	{
		Node* subR = parent->_right;
		Node* subRL = subR->_left;
		Node* ppNode = parent->_parent;

		parent->_right = subRL;

		if (subRL)
		{
			subRL->_parent = parent;
		}

		subR->_left = parent;
		parent->_parent = subR;

		// parent 原来是根节点
		if (parent == _root)
		{
			_root = subR;
			subR->_parent = nullptr;
		}
		else
		{
			if (ppNode->_left == parent)
			{
				ppNode->_left = subR;
			}
			else
			{
				ppNode->_right = subR;
			}

			subR->_parent = ppNode;
		}
	}

	// 右单旋
	void RotateR(Node* parent)
	{
		Node* subL = parent->_left;
		Node* subLR = subL->_right;
		Node* ppNode = parent->_parent;

		parent->_left = subLR;

		if (subLR)
		{
			subLR->_parent = parent;
		}

		subL->_right = parent;
		parent->_parent = subL;

		// parent 原来是根节点
		if (parent == _root)
		{
			_root = subL;
			subL->_parent = nullptr;
		}
		else
		{
			if (ppNode->_left == parent)
			{
				ppNode->_left = subL;
			}
			else
			{
				ppNode->_right = subL;
			}

			subL->_parent = ppNode;
		}
	}

	void _InOrder(Node* root)
	{
		if (root == nullptr)
		{
			return;
		}

		_InOrder(root->_left);

		cout << root->_kv.first << " "
			<< root->_kv.second << " "
			<< (root->_c == RED ? "RED" : "BLACK")
			<< endl;

		_InOrder(root->_right);
	}

private:
	Node* _root = nullptr;
};

int main()
{
	RBTree<int, int> tree;

	int a[] = { 16, 3, 7, 11, 9, 26, 18, 14, 15 };

	for (auto e : a)
	{
		tree.insert(make_pair(e, e));
	}

	tree.InOrder();

	return 0;
}
```



# 4.3 set

```c++
#pragma once
#include "RBTree.h"

namespace lic
{
	template<class K>
	class set
	{
	private:
		struct SetKeyOfT
		{
			const K& operator()(const K& k)
			{
				return k;
			}
		};

	public:
		void insert(const K& k)
		{
			_t.insert(k);
		}

		void inorder()
		{
			_t.Inorder();
		}

		using iterator = typename RBTree<K, K, SetKeyOfT>::iterator;

		iterator begin()
		{
			return _t.begin();
		}

		iterator end()
		{
			return _t.end();
		}

	private:
		RBTree<K, K, SetKeyOfT> _t;
	};
}
```



# 4.4map

```c++
#pragma once
#include "RBTree.h"

namespace lic
{
	template<class K, class V>
	class map
	{
	public:
		struct MapKeyOfT
		{
			const K& operator()(const std::pair<K, V>& kv)
			{
				return kv.first;
			}
		};

		void insert(const std::pair<K, V>& kv)
		{
			_t.insert(kv);
		}

		void inorder()
		{
			_t.Inorder();
		}

		using iterator = typename RBTree<K, std::pair<K, V>,MapKeyOfT>::iterator;
		iterator begin()
		{
			return _t.begin();
		}

		iterator end()
		{
			return _t.end();
		}

	private:
		RBTree<K, std::pair<K, V>, MapKeyOfT> _t;
	};
}
```



## 公共的部分

```c++
#pragma once
using  std::swap;
using  std::cout;
using  std::endl;
enum Color
{
	BLACK,
	RED,
};

template<class T>
struct RBTreeNode
{
	RBTreeNode<T>* _left;
	RBTreeNode<T>* _right;
	RBTreeNode<T>* _parent;
	T _data;
	Color _c;

	RBTreeNode(const T& data)
		:_left(nullptr)
		, _right(nullptr)
		, _parent(nullptr)
		, _data(data)
		, _c(RED)
	{}
};

template<class T,class Ref, class Ptr>
struct __iterator
{
	using Node = RBTreeNode<T>;
	using Self = __iterator<T, Ref, Ptr>;
	Node* _node;

	__iterator(Node* node)
		:_node(node)
	{}

	Ref operator*()
	{
		return _node->_data;
	}

	Ptr operator->()
	{
		return &_node->_data;
	}

	Self operator++()
	{
		// 1.右边不是空的
		//1、如果右不为空，中序的下一个就是右子树的最左节点沿着路径往上找孩子是它的左的那个祖先
		//2、如果右为空，表示_node所在的子树已经放完成，在一个节点在他的祖先中找
		if (_node->_right)
		{
			Node* subleft = _node->_right;
			while (subleft->_left)
			{
				subleft = subleft->_left;
			}

			_node = subleft;
		}
		else
		{
			Node* cur = _node;
			Node* parent = cur->_parent;
			while (parent && cur == parent->_right)
			{
				cur = cur->_parent;
				parent = parent->_parent;
			}

			_node = parent;
		}

		return *this;
	}

	Self operator++(int)
	{
		Self temp(*this);

		*this++;

		return temp;
	}

	Self operator--()
	{
		// 
	}

	Self operator--(int)
	{
		// 
	}

	bool operator!=(const Self& s)
	{
		return _node != s._node;
	}
};

template<class K, class T, class KOfT>
class RBTree
{
	using Node = RBTreeNode<T>;
public:
	using iterator = __iterator<T, T&, T*>;
	using const_iterator = __iterator<T, const T&, const T*>;

	iterator begin()
	{
		Node* cur = _root;
		while (cur && cur->_left)
		{
			cur = cur->_left;
		}

		return cur;
	}

	iterator end()
	{
		return iterator(nullptr);
	}

	bool insert(const T& data)
	{
		// 1根节点插入
		if (_root == nullptr)
		{
			_root = new Node(data);
			_root->_c = BLACK;
			return true;
		}

		KOfT koft;
		Node* cur = _root;
		Node* parent = nullptr;
		while (cur)
		{
			if (koft(cur->_data) > koft(data))
			{
				parent = cur;
				cur = cur->_left;
			}
			else if (koft(cur->_data) < koft(data))
			{
				parent = cur;
				cur = cur->_right;
			}
			else
			{
				return false;
			}
		}

		cur = new Node(data);
		if (koft(parent->_data) < koft(cur->_data))
		{
			parent->_right = cur;
			cur->_parent = parent;
		}
		else
		{
			parent->_left = cur;
			cur->_parent = parent;
		}

		// 1.情况1 cur红 parent红色 uncle红色 granfather黑色 
		// 	 解决  cur红 parent黑色 uncle黑色 granfather红色：1.恢复黑色节点数量不变 2.红色的不能连续
		//          1.1如果g是根，把g变成黑色，结束
		//          1.2如果g不根，再见g父亲的颜色 
		//          1.2.1  g父亲的颜色黑色。结束
		//          1.2.2  g父亲的颜色红色。继续往上处理.  g是红色，g父亲也是红色，继续处理。
		// 解法方法 p和u变黑 g变红继续处理

		// 2.情况2 cur红 parent红色 uncle不存在or黑色 granfather黑色 
		// 2.1叔叔不存在  --------------------cur就是新增的节点
		// 2.2叔叔存在但是黑色-----------ur原来是黑的，这里cur变红，是由第一种情况变来的
		// 选择+变色


		/*   红       黑
			parent   uncle
		 红
		cur
		*/

		// 3.第三种情况:cur为红，p为红，g为黑，u不存在/u为黑 只不过是折线
		/*   红        黑
			parent   uncle
				 红
				cur
		*/
		cur->_c = RED;
		while (parent && parent->_c == RED)
		{
			Node* grandfather = parent->_parent;
			if (grandfather->_left == parent)
			{
				Node* uncle = grandfather->_right;
				if (uncle && uncle->_c == RED)
				{
					parent->_c = uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}
				else
				{
					if (cur == parent->_right)
					{
						RotateL(parent);
						swap(parent, cur);
					}

					RotateR(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}
			else
			{
				Node* uncle = grandfather->_left;
				if (uncle && uncle->_c == RED)
				{
					parent->_c = uncle->_c = BLACK;
					grandfather->_c = RED;

					cur = grandfather;
					parent = cur->_parent;
				}
				else
				{
					if (cur == parent->_left)
					{
						RotateR(parent);
						swap(parent, cur);
					}

					RotateL(grandfather);
					grandfather->_c = RED;
					parent->_c = BLACK;

					break;
				}
			}
		}
		_root->_c = BLACK;
		return true;
	}

	void RotateL(Node* parent)
	{
		Node* pparent = parent->_parent;
		Node* subR = parent->_right;
		Node* subRL = subR->_left;

		parent->_right = subRL;
		if (subRL)  // subRL不是空的时候需要指向父亲节点
			subRL->_parent = parent;

		subR->_left = parent;
		parent->_parent = subR;

		// 1.parent是_root,现在subR是整棵树的根
		// 2.parent为根的树只是整颗树中的子树，改变链接关系，那么subR要顶替他的位置
		if (parent == _root)
		{
			_root = subR;
			subR->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = subR;
			else
				pparent->_right = subR;

			subR->_parent = pparent;
		}
	}

	void RotateR(Node* parent)
	{
		Node* sunL = parent->_left;
		Node* sunLR = sunL->_right;
		Node* pparent = parent->_parent;

		parent->_left = sunLR;
		if (sunLR)
			sunLR->_parent = parent;

		sunL->_right = parent;
		parent->_parent = sunL;

		if (parent == _root)
		{
			_root = sunL;
			sunL->_parent = nullptr;
		}
		else
		{
			if (pparent->_left == parent)
				pparent->_left = sunL;
			else
				pparent->_right = sunL;

			sunL->_parent = pparent;
		}
	}

	Node* find(const K& key)
	{
		KOfT koft;
		Node* cur = _root;
		while (cur)
		{
			if (koft(cur->_data) < koft(key))
			{
				cur = cur->_right;
			}
			else if(koft(cur->_data) > koft(key))
			{
				cur = cur->_left;
			}
			else
			{
				return nullptr;
			}
		}

		return cur;
	}

	void Inorder() const
	{
		InorderHelper(_root);
	}

	//void InorderHelper(const Node* root) const
	//{
	//	if (root == nullptr)
	//		return;

	//	InorderHelper(root->_left);
	//	//cout << root->_kv.first << " " << root->_kv.second << endl;
	//	InorderHelper(root->_right);
	//}

	void InorderHelper(const Node* root) const
	{
		if (root == nullptr)
			return;

		InorderHelper(root->_left);

		KOfT koft;  // ✅ 创建仿函数对象
		std::cout << koft(root->_data) << " ";  // ✅ 提取Key

		InorderHelper(root->_right);
	}


	bool IsBalance()
	{
		if (_root == nullptr)
			return true;

		// 1. 根节点必须是黑色
		if (_root->_c == RED)
			return false;

		// 2. 统计最左路径的黑色节点数量，作为参考值
		int refNum = 0;
		Node* cur = _root;

		while (cur)
		{
			if (cur->_c == BLACK)
				++refNum;

			cur = cur->_left;
		}

		// 3. 递归检查每一条路径
		return Check(_root, 0, refNum);
	}

private:
	Node* _root = nullptr;
	bool Check(Node* root, int blackNum, int refNum)
	{
		// 递归结束，走完一条路径
		if (root == nullptr)
		{
			if (blackNum != refNum)
			{
				cout << "黑色节点数量不相等" << endl;
				return false;
			}

			return true;
		}

		// 遇到黑色节点，计数++
		if (root->_c == BLACK)
		{
			++blackNum;
		}

		// 检查是否存在连续的红色节点
		if (root->_c == RED
			&& root->_parent
			&& root->_parent->_c == RED)
		{
			cout << "存在连续的红色节点" << endl;
			return false;
		}

		// 递归检查左右子树
		return Check(root->_left, blackNum, refNum)
			&& Check(root->_right, blackNum, refNum);
	}
};
```































