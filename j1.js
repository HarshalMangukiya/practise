// let arr = [1,2,3,4]

// arr.forEach((a)=>{
//     console.log(a)
// })

// console.log(arr.map(n=>n*n))

// let narr = arr.map((n)=>{
//     return n+2
// })

// console.log(narr)

// let even = arr.filter((n)=>{
//     return n%2==0
// })

// console.log(even)
// console.log(arr)
// let newarr = [...arr,...even]
// console.log(newarr) 

let data = {
    name : "harshal",
    income : "bohot hi jyada"
}

let jdata = JSON.stringify(data)
console.log(jdata)

let rdata = JSON.parse(jdata)
console.log(rdata)