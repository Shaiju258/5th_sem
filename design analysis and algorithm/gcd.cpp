
#include<iostream>
using namespace std;

int count = 0;

int gcd(int a, int b){
    count++;

    if(b == 0){
        return a;
    }
    else{
        return gcd(b, a % b);
    }
}

int main(){
    int a, b;

    cout << "===== Shaiju Maharjan =====\n";
    cout << "\nEnter two numbers to find GCD: ";
    cin >> a >> b;

    int result = gcd(a, b);

    cout << "\nThe GCD of (" << a << ", " << b
         << ") is " << result << endl;

    cout << "Total number of steps = " << count << endl;

    return 0;
}

