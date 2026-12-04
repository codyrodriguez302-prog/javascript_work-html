function sum_of_squares(num){let i = 1;
    let sum = 0;
    do{
        sum+=i**2;
        i+=2;

    }while (i<num);
return sum;
}
console.log(sum_of_squares(134001));