// Loại vòng lặp biết trước số lần lặp (for)


// for(Khởi tạo ; điều kiện; bước nhảy){
//     Block code để viết logic nghiệp vụ
// }

// for (let i = 1; i <= 10; i++) {
//     console.log("số thứ: ", i );
    
    
// }

//B1: index = 1
//B2: kiểm tra đkien
//B2.1: Nếu đkien đúng => Code sẽ chạt vào block và in ra i = 1
//B2.2: Sau khi thực hiện xong logic trong block code  -> tăng giá lên 1 (vào bước nhảy)
//B2.3: Đi kiểm tra đkien -> Quay về bước 2
//B2.4: Đkien sai -> Kết thúc vòng lặp 

let sum = 0;

for(let i=1 ; i<=20 ; i++){
    console.log(i);
//cứ mỗi lần duyệt ta sẽ tiến hành cộng dồn các giá trị    
    sum = sum + i;
}

console.log("Tổng các số từ 1 - 20 : ", sum);


//xây dựng in ra bảng cửu chương
for(let i = 1; i<= 10; i++){
    console.log("Bảng cửu chương số : ", i);
    
    for(let j = 1 ; j <= 10 ; j++){
        console.log(`${i} x ${j} = ${i*j}`);
        
    }
} 


//Vòng lặp  không biết trước được số lần lặp (while ; do-while)
let i = 1;
while (i<=10) {
    console.log("i = ", i);
    i++;
}


// //Xây dựng ứng dụng đoán số
// let number = "";
// while(number !== "123"){
//     number = prompt("Vui lòng nhập số ");
// }

// console.log("Số bạn đã đoán đúng là : ", number);



//Xây dựng ứng dụng kiểm tra số nguyên dương
// let number = "";
// while(number <= 0){
//     number = +prompt("Nhập số nguyên bất kì: ");
// }

// console.log("Số vừa nhập là : ",number);



//Vòng lặp Do - While
// //In ra các số từ 1-10
// let number = 0;
// do{
//     number++;
//     console.log("number: ", number);
    
// }while(number < 10);


// //Giới hạn đăng nhập mật khẩu vào app ngân hàng
// let count = 0;
// let password = "";

// do{
//     password = prompt("Vui lòng nhập mật khẩu");
    
//     if(password !== "123" ){
//         count++;
//     }
// }while(count < 3 && password !== "123");

// if(count === 3){
//     alert("Tài khoản bị khóa")
// }else{
//     alert("Đăng nhập thành công!");
// }



let sum_1 = 0;
for(let i = 0 ; i < 3; i++){
    sum_1 = i++;
}

console.log("tổng: ", sum_1);


