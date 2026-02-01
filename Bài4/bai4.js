

let countMat = 0;
let countHet = 0;
let countTonKho = 0;
let countHangBinhThuong = 0;
let totalBook = 0;

while(true){
    let input = prompt("Tiếp tục kiểm kê sách tiếp theo? (có / không)");

    input = input.toLowerCase();

    if(input !== "có" && input !== "không"){
      console.log("Nhập không hợp lệ! Vui lòng nhập (có / Không)");
    }else if(input === "không"){
        break;  
    }else{
        let bookId = prompt("Nhập mã sách");
        while(!bookId){
            bookId = prompt("Mã sách không được để trống! Vui lòng nhập lại");
        }

        let bookName = prompt("Nhập tên sách");


        let numbers = prompt("Nhập số lượng thực tế có  trong kho (số nguyên >= 0)")

        numbers = parseInt(numbers);
        while(isNaN(numbers) || numbers < 0){
            numbers = parseInt(prompt("Số lượng nhập không hợp lệ! Vui lòng nhập lại (> 0)"));
        }


        let BookStatus = prompt("Nhập trạng thái cho sách bằng chỉ số (1 / 2)");
        while(BookStatus != 1 && BookStatus != 2){

            if(BookStatus == 1){
                console.log("1- Bình thường (có thể cho mượn");
                if(BookStatus == 1 && numbers == 0){
                    console.log("Sách hết (Vẫn còn trong hệ thống)");
                    countHet++;
                }else if(BookStatus == 1 && numbers >=10){
                    console.log("Sách tồn kho nhiều");
                    countTonKho++;
                }else if(BookStatus == 1 && numbers >= 1 && numbers <= 9 ){
                    console.log("Sách tồn kho bình thường");
                    countHangBinhThuong++;
                }else{
                    console.log("Trạng thái hoặc số lượng nhập không hợp lệ!");
                    
                }
                break;
            }else if(BookStatus == 2){
                console.log("2 - Mất (không còn trong kho");
                countMat++;
                break;
            }else{
                BookStatus = prompt("Trạng thái nhập không hợp lệ vui lòng nhập (1 / 2)");
                
            }
        }
        totalBook++;
    }


}

console.log(`
    Tổng số sách đã kiểm kê: ${totalBook};
    Số sách mất: ${countMat} cuốn
    số sách hết hàng: ${countHet} cuốn
`);
