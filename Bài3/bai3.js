
let countTrue = 0;
let countFalse = 0;


while(true){

let input = prompt("Có yêu cầu gia hạn mới không? (có / không)");

input = input.toLowerCase();

if(input === "không"){
    break;
}else if(input === "có"){
    let name = prompt("Nhập tên bạn đọc");
    let bookName = prompt("Nhập tên sách");
    
    let dayBorrows = prompt("Nhập số ngày mượn (>=1)");
    dayBorrows = Number(dayBorrows);

    if(dayBorrows < 1){
        console.log("Số ngày mượn nhập không hợp lệ");
        
    }


    let dayExtension = prompt("Nhập số ngày muốn gia hạn thêm (>=1)");
    dayExtension = Number(dayExtension);

    if(dayExtension < 1){
        console.log("Số ngày gia hạn thêm không hợp lệ");
        
    }

    let total = dayBorrows + dayExtension;

    if(total > 60){
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        countFalse++;
    }else if(total <= 60 && total > 45){
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        countFalse++;
    }else{
        console.log("Gia hạn thành công");
        countTrue++;
    }
    
console.log("Số lần gia hạn thành công: ", countTrue);
console.log("Số lần gia hạn Thất bại là: ", countFalse);


}else{
    console.log("Nhập yêu cầu không hợp lệ");
    
}
}



