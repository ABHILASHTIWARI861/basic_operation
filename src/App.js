//ways to use map function in react js

//1)map function with normal function
// const number = [2,3,4,5,6,7,8,9];
// console.log(number);
// function num(x){
//   return x*2;
// }
// const ans = [];
// const res=number.map(num);
// ans.push(res);
// console.log(ans);

//2)map function with arrow function
// const number = [2,3,4,5,6,7,8,9];
// console.log(number);
// const ans = [];
// const res=number.map((x)=>{
//   return(x*2);
// })
// ans.push(res);
// console.log(ans);

//3)forEach loop with normal function
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// const ans1 = [];
// function nums(x){
//   ans1.push(x*2);
// }
// number1.forEach(nums)
// console.log(ans1);

//4)forEach loop with arrow function
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// const ans1 = [];
// number1.forEach((x)=>{
// ans1.push(x*2);
// })
// console.log(ans1);


//5)normal forEach loop
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// const ans1 = [];
// number1.forEach((x)=>{
// ans1.push(x>5);  // It return boolean value to get value we will use filter function
// })     
// console.log(ans1);

//6) filter function
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// const res=number1.filter((x)=>{
// return(x>6);
// })
// console.log(res);

//Both 7 and 8 are used to find sum of array elements
//7) normal forEach loop
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// var cnt=0;
// number1.forEach((x)=>{
// cnt+=x;
// })
// console.log(cnt);

//8) reduce function
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// var ans=number1.reduce((x,y)=>{
//   return x+y;
// })
// console.log(ans);

//9)
// find function 
// const number1 = [2,3,4,5,6,7,8,9];
// console.log(number1);
// const ans=number1.find((x)=>{
//   return(x>5);
// })
// console.log(ans);