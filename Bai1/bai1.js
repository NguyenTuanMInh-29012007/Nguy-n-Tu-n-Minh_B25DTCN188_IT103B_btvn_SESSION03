let totalBorrow = prompt("Hôm nay có bao nhiêu lượt mượn sách?");

totalBorrow = Number(totalBorrow);

if(totalBorrow < 1){
    console.log("Số lượt mượn sách nhập khong hợp lệ");
    
}else{
    console.log("Hôm nay có: ", totalBorrow + " lượt mượn sách");
    
}

let count = 0;

for(let i = 1 ; i <= totalBorrow ; i++){
    let userName = prompt("Nhập tên người mượn: ");
    let bookName = prompt("Tên sách: ");
    let day = prompt("Nhập số ngày mượn từ (1 - 30 ngày)");
    day = Number(day);

    if(day < 1 || day > 30){
        console.log("số  ngày mượn không hợp lệ");
        continue;
    }
    count++;

    if(day > 14 ){
        console.log("Cảnh báo: Thời gian mượn vượt quy định ( tối đa 14 ngày)");
        
    }else{
        console.log("Mượn thành công");
        
    }

    console.log("Tên người mượn: ", userName);
    console.log("Tên sách: ",bookName);
    console.log("Số ngày mượn: ", day);
    
    
}


console.log("Tổng số lượt mượn hợp lệ trong ngày: " , count);
