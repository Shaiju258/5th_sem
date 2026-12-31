
#include<iostream>
using namespace std;

int count = 0;

int factorial(int n){
    count++;

    if(n == 1){
        return 1;
    }
    else{
        return (n * factorial(n-1));
    }
}

int main(){
    int n;

    cout << "===== Shaiju Maharjan =====\n";
    cout << "\nEnter a number: ";
    cin >> n;

    int result = factorial(n);

    cout << "\nThe factorial of " << n << " is " << result << ".";

    cout << "\nTotal number of steps = " << count << endl;

    return 0;
}

