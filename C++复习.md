# 1复习

## 1.1指针

```c++
#include <iostream>
#include <cstring>
using namespace std;

void test1()
{
    //// 一维数组
    int a[] = { 1, 2, 3, 4 };
    int* ptr = a;
    auto it = &a;
    int(*ptr)[4] = &a; // 数组指针对的类型
   
    // *(a+i) = arr[i]; 等价的

    cout << "1:" << sizeof(a) << endl;          // 数组大小16字 节
    cout << "2:" << sizeof(a + 0) << endl;      // 地址八字节
    cout << "3:" << sizeof(*a) << endl;         // 第一个元素4字节
    cout << "4:" << sizeof(a + 1) << endl;      // 地址八字节
    cout << "5:" << sizeof(a[1]) << endl;       // 第二个元素4字节
    cout << "6:" << sizeof(&a) << endl;         // 地址八字节
    cout << "7:" << sizeof(*&a) << endl;        // 数组大小16字节
    cout << "8:" << sizeof(&a + 1) << endl;     // 地址八字节
    cout << "9:" << sizeof(&a[0]) << endl;      // 地址八字节
    cout << "10:" << sizeof(&a[0] + 1) << endl; // 地址八字节
    cout << &a << endl; // 这是取整个数组的地址
    cout << (&a+1) << endl; // 整数组的地址+1
}

void test2()
{
    // 字符数组 (注意：没有 '\0' 结尾)
    char arr[] = { 'a', 'b', 'c', 'd', 'e', 'f' };
    //char arr[] = { 'a', 'b', 'c', 'd', 'e', 'f' ,'\0'};
    char (*ptr)[6] = &arr;
    auto ptr2  = &arr;

    char* ptr = arr;

    // 第一部分：sizeof
    cout << sizeof(arr) << endl; // 整个数组 7
    cout << sizeof(arr + 0) << endl; // 地址八字节
    cout << sizeof(*arr) << endl;    // 一个字节
    cout << sizeof(arr[1]) << endl;  // 一个字节
    cout << sizeof(&arr) << endl;    // 地址八字节
    cout << sizeof(&arr + 1) << endl; // 地址八字节
    cout << sizeof(&arr[0] + 1) << endl; // 地址八字节

    cout << "----------------" << endl; // 分隔线

    // 第二部分：strlen (极度危险，非必要勿模仿)
    cout << strlen(arr) << endl; // 6
    cout << strlen(arr + 0) << endl;  // 6

     //下面这两行会引起程序崩溃（Segmentation fault），因为把字符 'a' 和 'b' 当成了地址去访问
    // cout << strlen(*arr) << endl; 
    // cout << strlen(arr[1]) << endl;
    //cout << strlen(&arr) << endl;

    // //下面这行也会越界，因为 &arr+1 指向了数组后面的未知内存
    // cout << strlen(&arr+1) << endl; 
}

int main() 
{
    test2();

    return 0;
}
```

**sizeof数组名  数组总体大小   strlent计算到斜杠零  不计算斜杠零。**

## 1.2指针数组和数组指针

```c++
#include <iostream>
using namespace std;

int main() 
{
    int a1 = 22;
    int a2 = 22;
    int a3 = 22;
    int* arr[] = { &a1, &a2, &a3 }; // 指针数组

    int* (*ptr)[3] = &arr; // 数组指针

    return 0;
}
```

## 1.3函数指针

```c++
#include <iostream>
using namespace std;

int add(int a, int b)
{
    return a + b;
}

int main() 
{
    using ptr = int(*)(int, int); // 1.*表示是指针 2.()表示函数的参数 3最左边是函数返回值
    ptr p = &add;

    return 0;
}
```

## 1.4数据的存储

```c++
#include <iostream>
using namespace std;

int main() 
{
    int a = 1;
    // 00000000 00000000 00000000 00000001
    // 00000001 00000000 00000000 00000000
    char* p = (char*)(&a);
    cout << (int)*p << endl; // 1

    union 
    {
        int i;
        char c;
    } test;

    test.i = 1; // 内存中表示为 0x00000001

    if (test.c == 1) {
        cout << "小端模式 (Little-Endian)" << endl;
    }
    else {
        cout << "大端模式 (Big-Endian)" << endl;
    }

    return 0;
}
```

**源码反码补码 **

**整型的提升和截断**







