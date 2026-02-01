let totalReturn = prompt("Hôm nay có bao nhiêu lượt trả sách")

totalReturn = Number(totalReturn);

let count = 0;

if(totalReturn < 1){
    console.log("Số lượt trả không hợp lệ");
    
}else{
    console.log("Hôm nay có: " + totalReturn + " lượt trả sách");
    
}

for(let i = 1 ; i <= totalReturn ; i++){
    let userName = prompt("Nhập tên người trả");
    let bookName = prompt("Tên sách được trả ");
    let dayBorrows = prompt("Số ngày mượn thực tế (>1)");

    dayBorrows = Number(dayBorrows);

    if(dayBorrows < 1){
        console.log("Số ngày mượn nhập không hợp lệ");
        
    }else{
        console.log("số ngày mượn thực tế: ", dayBorrows);

        if(dayBorrows <= 14){
            console.log("trả đúng  hạn");
            
        }else if(dayBorrows >= 15 || dayBorrows < 21){
            console.log("Trả  muộn nhẹ" + " " +"Phạt nhắc nhở");
            count++;
            
        }else{
            console.log("Quá hạn nghiêm trọng" + " " + "Cần ghi biên bản phạt");
            count++;
        }
        
    }

}

console.log("Tổng số lượt trả sách: ", totalReturn);

console.log("số lượt trả muộn (>=15)" ,count);


